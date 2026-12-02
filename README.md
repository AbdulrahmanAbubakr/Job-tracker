# Job Tracker

A Node.js application for managing and tracking job applications.

## Features

- Manage job applications.
- Store application data in MongoDB.
- RESTful API endpoints.

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose

## Installation

1. Clone the repository:

```bash
git clone https://github.com/AbdulrahmanAbubakr/Job-tracker
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file based on `.env.example`.

4. Configure your environment variables:

```env
MONGO_URI=mongodb://127.0.0.1:27017/job-tracker
PORT=5000
```

## Running the Project

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

## API Endpoints

| Method | Endpoint      | Description        |
| ------ | ------------- | ------------------ |
| GET    | /api/jobs     | Get all jobs       |
| GET    | /api/jobs/:id | Get a specific job |
| POST   | /api/jobs     | Create a new job   |
| PATCH  | /api/jobs/:id | Update a job       |
| DELETE | /api/jobs/:id | Delete a job       |

**Note:** Update the endpoints table to match your actual API routes.
