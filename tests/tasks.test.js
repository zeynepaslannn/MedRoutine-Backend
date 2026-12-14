const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server');

async function withServer(run) {
  const app = createApp({ initialTasks: [] });
  const server = app.listen(0);
  await new Promise(resolve => server.once('listening', resolve));
  const { port } = server.address();
  try {
    await run(`http://127.0.0.1:${port}`);
  } finally {
    await new Promise((resolve, reject) =>
      server.close(error => error ? reject(error) : resolve())
    );
  }
}

const sample = {
  title: 'Prepare sprint review',
  description: 'Collect completed work and prepare the team review.',
  priority: 'high',
  assignee: 'Zeynep Aslan'
};

test('GET / returns TaskFlow API information', async () => {
  await withServer(async baseUrl => {
    const response = await fetch(baseUrl);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.match(body.name, /TaskFlow/);
    assert.equal(body.endpoints.createTask, 'POST /tasks');
  });
});

test('POST, GET list, GET detail, PUT and DELETE complete CRUD', async () => {
  await withServer(async baseUrl => {
    const created = await fetch(`${baseUrl}/tasks`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(sample)
    });
    const createdBody = await created.json();
    assert.equal(created.status, 201);
    assert.equal(createdBody.data.assignee, 'Zeynep Aslan');
    const id = createdBody.data.id;

    const list = await fetch(`${baseUrl}/tasks`);
    const listBody = await list.json();
    assert.equal(list.status, 200);
    assert.equal(listBody.count, 1);
    assert.equal(listBody.data[0].id, id);

    const detail = await fetch(`${baseUrl}/tasks/${id}`);
    assert.equal(detail.status, 200);
    assert.equal((await detail.json()).data.title, sample.title);

    const updated = await fetch(`${baseUrl}/tasks/${id}`, {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ status: 'completed', assignee: 'Can Yilmaz' })
    });
    const updatedBody = await updated.json();
    assert.equal(updated.status, 200);
    assert.equal(updatedBody.data.status, 'completed');
    assert.equal(updatedBody.data.assignee, 'Can Yilmaz');

    const deleted = await fetch(`${baseUrl}/tasks/${id}`, { method: 'DELETE' });
    assert.equal(deleted.status, 200);
    assert.equal((await deleted.json()).data.id, id);

    const missing = await fetch(`${baseUrl}/tasks/${id}`);
    assert.equal(missing.status, 404);
  });
});

test('Invalid task data returns 400', async () => {
  await withServer(async baseUrl => {
    const response = await fetch(`${baseUrl}/tasks`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ title: '', description: 10, priority: 'urgent', assignee: '' })
    });
    assert.equal(response.status, 400);
  });
});
