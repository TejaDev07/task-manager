# TaskAI - Smart Task Manager

A full stack task management application with AI-powered task description generation built with Next.js, Node.js, Express, MongoDB, and Google Gemini AI.

## Tech Stack

- **Frontend:** Next.js 14, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **AI Integration:** Google Gemini API
- **Authentication:** JWT (JSON Web Tokens)

## Features

- User Registration and Login with JWT authentication
- Create, Read, Update, Delete tasks
- Filter tasks by status and priority
- Search tasks by title
- AI-powered task description generator using Google Gemini
- Responsive dark UI

## Prerequisites

Make sure you have the following installed:
- Node.js (v18 or higher)
- MongoDB (running locally)
- Git

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/task-manager.git
cd task-manager
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=supersecretjwtkey123456789
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the backend:
```bash
npm run dev
```

Backend runs on: http://localhost:5000

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

Create a `.env.local` file in the frontend folder:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

Frontend runs on: http://localhost:3000

## API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

### AI
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/ai/suggest | Generate AI description |

## Project Structure
```
task-manager/
├── backend/
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── tasks.js
│   │   └── ai.js
│   ├── .env
│   ├── server.js
│   └── package.json
└── frontend/
    ├── app/
    │   ├── dashboard/
    │   │   └── page.tsx
    │   ├── login/
    │   │   └── page.tsx
    │   ├── register/
    │   │   └── page.tsx
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── Navbar.tsx
    │   ├── TaskCard.tsx
    │   └── TaskModal.tsx
    ├── lib/
    │   └── api.ts
    ├── .env.local
    └── package.json
```