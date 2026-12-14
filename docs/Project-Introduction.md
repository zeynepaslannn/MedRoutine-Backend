# MedRoutine – Project Introduction

## Purpose
MedRoutine is a REST API designed to organize user-created medication reminders and daily routines in one place. The project demonstrates the practical use of Node.js and Express.js concepts covered in backend development training.

## Scenario
A user wants to keep track of personal reminders, such as a medication reminder entered according to their own prescription, a morning skincare routine, or another daily task. The API allows the user to create, view, update, and delete these tasks.

## Main Features
- Create a new reminder or routine task.
- List all tasks.
- View the details of a selected task.
- Update task information and completion status.
- Delete a task.
- Record incoming API requests through logger middleware.

## API Design
The system follows REST API principles. The `/tasks` resource supports the five basic CRUD operations through GET, POST, PUT, and DELETE HTTP methods.

## Data Fields
Each task contains an ID, title, description, category, scheduled time, priority, status, and creation timestamp. Categories include medication, routine, and other. Status can be pending or completed.

## Scope and Limitation
The project is a reminder-management tool only. It does not diagnose conditions, recommend treatments, or calculate medication doses. The initial version stores data in memory, so records are reset when the server stops. Persistent database storage may be added as a future improvement.
