const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server');

async function withServer(run, initialTasks = []) {
  const app = createApp({ initialTasks });
  const server = app.listen(0);
  await new Promise(resolve => server.once('listening', resolve));
  const baseUrl = `http://127.0.0.1:${server.address().port}`;
  try {
    await run(baseUrl);
  } finally {
    await new Promise((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
    });
  }
}

const sample = {
  title: 'Sprint değerlendirmesini hazırla',
  description: 'Tamamlanan işleri ekip değerlendirmesi için hazırla.',
  priority: 'high',
  assignee: 'Zeynep Aslan'
};

const jsonRequest = (url, method, body) => fetch(url, {
  method,
  headers: {'content-type': 'application/json'},
  body: JSON.stringify(body)
});

test('GET / TaskFlow API bilgilerini döndürür', async () => {
  await withServer(async baseUrl => {
    const response = await fetch(baseUrl);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.match(body.name, /TaskFlow/);
    assert.equal(body.endpoints.createTask, 'POST /tasks');
  });
});

test('POST, GET list, GET detail, PUT ve DELETE CRUD akışı', async () => {
  await withServer(async baseUrl => {
    const created = await jsonRequest(`${baseUrl}/tasks`, 'POST', sample);
    const createdBody = await created.json();
    assert.equal(created.status, 201);
    assert.equal(createdBody.data.status, 'pending');
    assert.equal(createdBody.data.assignee, sample.assignee);
    assert.ok(Number.isInteger(createdBody.data.id));
    assert.ok(Date.parse(createdBody.data.createdAt));
    assert.equal(createdBody.data.createdAt, createdBody.data.updatedAt);
    const id = createdBody.data.id;

    const list = await fetch(`${baseUrl}/tasks`);
    const listBody = await list.json();
    assert.equal(list.status, 200);
    assert.equal(listBody.count, 1);
    assert.equal(listBody.data[0].id, id);

    const detail = await fetch(`${baseUrl}/tasks/${id}`);
    assert.equal(detail.status, 200);
    assert.equal((await detail.json()).data.title, sample.title);

    const updated = await jsonRequest(`${baseUrl}/tasks/${id}`, 'PUT', {
      status: 'completed', assignee: 'Can Yılmaz'
    });
    const updatedBody = await updated.json();
    assert.equal(updated.status, 200);
    assert.equal(updatedBody.data.status, 'completed');
    assert.equal(updatedBody.data.assignee, 'Can Yılmaz');
    assert.equal(updatedBody.data.createdAt, createdBody.data.createdAt);
    assert.ok(Date.parse(updatedBody.data.updatedAt) >= Date.parse(createdBody.data.createdAt));

    const deleted = await fetch(`${baseUrl}/tasks/${id}`, {method: 'DELETE'});
    assert.equal(deleted.status, 200);
    assert.equal((await deleted.json()).data.id, id);
    const missing = await fetch(`${baseUrl}/tasks/${id}`);
    assert.equal(missing.status, 404);
  });
});

test('POST /tasks eksik alan, geçersiz öncelik/durum ve hatalı tipleri reddeder', async t => {
  await withServer(async baseUrl => {
    await t.test('eksik zorunlu alan', async () => {
      const response = await jsonRequest(`${baseUrl}/tasks`, 'POST', {title: 'Başlık'});
      assert.equal(response.status, 400);
      assert.ok((await response.json()).errors.length > 0);
    });
    await t.test('geçersiz öncelik', async () => {
      const response = await jsonRequest(`${baseUrl}/tasks`, 'POST', {...sample, priority: 'urgent'});
      assert.equal(response.status, 400);
    });
    await t.test('geçersiz durum', async () => {
      const response = await jsonRequest(`${baseUrl}/tasks`, 'POST', {...sample, status: 'blocked'});
      assert.equal(response.status, 400);
    });
    await t.test('hatalı veri tipleri', async () => {
      const response = await jsonRequest(`${baseUrl}/tasks`, 'POST', {
        title: 42, description: ['metin'], priority: 'low', assignee: false
      });
      assert.equal(response.status, 400);
    });
    await t.test('boş açıklama', async () => {
      const response = await jsonRequest(`${baseUrl}/tasks`, 'POST', {...sample, description: '   '});
      assert.equal(response.status, 400);
    });
  });
});

test('Geçersiz ve bulunamayan görev ID yanıtları ayrıdır', async () => {
  await withServer(async baseUrl => {
    assert.equal((await fetch(`${baseUrl}/tasks/not-an-id`)).status, 400);
    assert.equal((await fetch(`${baseUrl}/tasks/0`)).status, 400);
    assert.equal((await fetch(`${baseUrl}/tasks/999999`)).status, 404);
  });
});

test('PUT boş güncellemeyi ve geçersiz alanları reddeder', async () => {
  await withServer(async baseUrl => {
    const created = await jsonRequest(`${baseUrl}/tasks`, 'POST', sample);
    const id = (await created.json()).data.id;
    assert.equal((await jsonRequest(`${baseUrl}/tasks/${id}`, 'PUT', {})).status, 400);
    assert.equal((await jsonRequest(`${baseUrl}/tasks/${id}`, 'PUT', {status: 'waiting'})).status, 400);
    assert.equal((await jsonRequest(`${baseUrl}/tasks/${id}`, 'PUT', {id: 15})).status, 400);
  });
});

test('Silinen görev ID değeri yeniden kullanılmaz', async () => {
  await withServer(async baseUrl => {
    const first = await jsonRequest(`${baseUrl}/tasks`, 'POST', sample);
    const firstId = (await first.json()).data.id;
    await fetch(`${baseUrl}/tasks/${firstId}`, {method: 'DELETE'});
    const second = await jsonRequest(`${baseUrl}/tasks`, 'POST', sample);
    assert.notEqual((await second.json()).data.id, firstId);
  });
});

test('Logger CRUD isteklerini ve hatalı JSON isteğini kaydeder', async () => {
  await withServer(async baseUrl => {
    const originalLog = console.log;
    const lines = [];
    console.log = line => lines.push(line);
    try {
      const created = await jsonRequest(`${baseUrl}/tasks`, 'POST', sample);
      const id = (await created.json()).data.id;
      await fetch(`${baseUrl}/tasks`);
      await fetch(`${baseUrl}/tasks/${id}`);
      await jsonRequest(`${baseUrl}/tasks/${id}`, 'PUT', {status: 'completed'});
      await fetch(`${baseUrl}/tasks/${id}`, {method: 'DELETE'});
      const malformed = await fetch(`${baseUrl}/tasks`, {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: '{"title":'
      });
      assert.equal(malformed.status, 400);
    } finally {
      console.log = originalLog;
    }
    assert.equal(lines.length, 6);
    for (const line of lines) {
      assert.match(line, /^\[\d{4}-\d{2}-\d{2}T.*Z\] (GET|POST|PUT|DELETE) \/tasks/);
    }
    assert.match(lines[0], /POST \/tasks$/);
    assert.match(lines[1], /GET \/tasks$/);
    assert.match(lines[2], /GET \/tasks\/\d+$/);
    assert.match(lines[3], /PUT \/tasks\/\d+$/);
    assert.match(lines[4], /DELETE \/tasks\/\d+$/);
    assert.match(lines[5], /POST \/tasks$/);
  });
});

test('Tanımsız endpoint 404 yanıtı döndürür', async () => {
  await withServer(async baseUrl => {
    const response = await fetch(`${baseUrl}/unknown`);
    assert.equal(response.status, 404);
    assert.equal(typeof (await response.json()).message, 'string');
  });
});
