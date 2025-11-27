# Task Management Application

A full-stack Task Management Web Application built with MERN stack, featuring a modern UI with ShadCN components and dark/light theme support.

## Features

- User authentication (Sign Up / Sign In)
- Task CRUD operations
- Role-based access control (Admin can delete tasks)
- Pagination for task list
- Light/Dark theme switcher
- Responsive design with ShadCN UI
- Modern and clean interface

## Tech Stack

### Frontend
- React.js
- Vite
- ShadCN UI
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- JWT Authentication
- bcryptjs

## Project Structure

```
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── middleware/
│   │   └── auth.js
│   ├── scripts/
│   │   └── createAdmin.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── lib/
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanagement
JWT_SECRET=your_jwt_secret_key_here
```

4. Make sure MongoDB is running on your system

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

6. (Optional) Create an admin user:
```bash
npm run create-admin admin@example.com admin123 "Admin User"
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/signin` - Login user
- `GET /api/auth/me` - Get current user

### Tasks
- `GET /api/tasks?page=1&limit=10` - Get tasks with pagination
- `GET /api/tasks/:id` - Get a single task
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task (Admin only)

## User Roles

- **User**: Can create, read, and update tasks
- **Admin**: Can create, read, update, and delete tasks

## Deployment

### Backend
Deploy to platforms like Heroku, Railway, or Render. Make sure to set environment variables.

### Frontend
Deploy to Vercel or Netlify. Update the API URL in axios configuration if needed.

## License

MIT

