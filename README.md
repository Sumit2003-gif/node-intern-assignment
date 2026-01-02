# Nudge Management System & Event API 🚀

This repository contains the solution for the Node.js Intern assignment, focusing on scalable architecture and schema-less data management.

---

## 🛠 Technology Stack

* **Runtime Environment:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB (Native Driver v7.0.0) — **No Mongoose Used**
* **Architecture:** MVC (Model-View-Controller) Pattern

---

## 📝 Task 2: API Documentation (Nudge Management)
> 🔗 **Documentation Link:** https://docs.google.com/document/d/1OeTQYjebkFSlv4sdyjqt2xpNlMqxEVDjc2nt7ovJGyo/edit?usp=sharing

### 1. Introduction
A **"Nudge"** is an engagement tool designed to notify users about events or articles, helping drive user interaction through timely notifications.

### 2. Object Data Model
The nudge data follows a flexible, schema-less document structure to support various asset types and dynamic content requirements.

| Field Name     | DataType | Constraint      | Description                                  |
| :------------- | :------- | :-------------- | :------------------------------------------- |
| `tag`          | String   | Required        | Specifies 'Events' or 'Articles'             |
| `title`        | String   | Max 60 chars    | Primary headline of the nudge                |
| `image_url`    | String   | Required        | URL for the cover image                      |
| `scheduled_on` | Date     | Required        | Live date for the nudge                      |
| `timings`      | Object   | From/To strings | Timing window for the notification           |
| `invitation`   | String   | Required        | Short CTA message (Invitation text)          |

### 3. API Endpoints
**Base URL:** `/api/v3/app`

* **POST `/nudges`**
    * Creates a new nudge document.
* **GET `/nudges?id=:id`**
    * Fetches a specific nudge by its unique MongoDB `_id`.
* **PUT `/nudges/:id`**
    * Updates an existing nudge record using its ID.
* **DELETE `/nudges/:id`**
    * Permanently removes a nudge document.

---

## ⚙️ Task 1: Core Features

* **Schema-less Design:** Built directly using `MongoClient` to handle dynamic data without the overhead of fixed schemas.
* **File Handling:** Integrated **Multer** middleware for efficient event image uploads.
* **Pagination:** GET requests for events are optimized with `limit` and `page` query parameters.

---

## 🚀 Local Installation

### 1. Clone the Repo
```bash
git clone https://github.com/Sumit2003-gif/node-intern-assignment.git
cd node-intern-assignment
```
### 2. Install Dependencies
```bash
npm install
```
### 3. Configure Environment
Create a .env file in the root directory and add your credentials:
```plaintext
PORT=3000
MONGODB_URL=your_mongodb_connection_string
```
### 4. Start Server
```bash
npm start
```
