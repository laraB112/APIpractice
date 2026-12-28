# REST API Practice

A simple REST API built with Next.js Route Handlers to practice HTTP methods and API operations for managing courses.

## Getting Started

Clone the repository:

```bash
git clone https://github.com/laraB112/APIpractice.git
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

The API will be available at `http://localhost:3000`.

## API Endpoints

### Courses

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/courses` | Retrieve all courses |
| POST | `/api/courses` | Create a new course |

### Individual Course

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| GET | `/api/courses/[id]` | Retrieve a course by ID |
| PATCH | `/api/courses/[id]` | Update a course |
| DELETE | `/api/courses/[id]` | Delete a course |

## Technologies

- Next.js
- TypeScript
- REST API 