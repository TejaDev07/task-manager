# Architecture Decisions

## Overview
TaskAI is a full stack web application following a client-server architecture with a REST API backend and a React-based frontend.

## Architecture Diagram
```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│                 │  HTTP   │                 │ Mongoose│                 │
│   Next.js App   │────────▶│  Express API    │────────▶│    MongoDB      │
│   (Port 3000)   │◀────────│  (Port 5000)    │◀────────│                 │
│                 │  JSON   │                 │         │                 │
└─────────────────┘         └────────┬────────┘         └─────────────────┘
                                     │
                                     │ HTTPS
                                     ▼
                            ┌─────────────────┐
                            │  Google Gemini  │
                            │      API        │
                            └─────────────────┘
```

## Technology Decisions

### Backend: Node.js + Express
- Lightweight and fast for REST API development
- Large ecosystem of npm packages
- Easy integration with MongoDB via Mongoose
- Simple JWT implementation for authentication

### Frontend: Next.js + TypeScript
- React-based with file-based routing
- TypeScript for type safety and better developer experience
- Tailwind CSS for rapid UI development
- App Router for modern React patterns

### Database: MongoDB
- Flexible schema for task data
- Easy to scale
- Native JSON support matches our API responses
- Mongoose ODM provides schema validation

### AI Integration: Google Gemini API
- Free tier available (no credit card required)
- Fast response times
- High quality text generation
- Simple REST API integration

### Authentication: JWT
- Stateless authentication
- Token stored in localStorage
- 7-day expiry for good UX
- Protected routes via middleware

## Security Measures
- Passwords hashed with bcryptjs (salt rounds: 10)
- JWT secret stored in environment variables
- API keys stored in environment variables
- CORS configured for frontend origin only
- Auth middleware protects all task and AI routes

## Data Flow

### User Authentication
1. User submits login form
2. Frontend sends POST to /api/auth/login
3. Backend validates credentials against MongoDB
4. JWT token returned and stored in localStorage
5. Token attached to all subsequent requests

### Task CRUD
1. Frontend sends request with JWT token
2. Auth middleware verifies token
3. Controller queries MongoDB with user ID filter
4. Response returned as JSON to frontend

### AI Suggestion
1. User enters task title and clicks AI Suggest
2. Frontend sends POST to /api/ai/suggest
3. Backend calls Google Gemini API with prompt
4. Generated description returned to frontend
5. Description auto-filled in the form