# AI-Powered Job Application Tracker

A full-stack MERN application to manually add, manage, and track job applications with an AI-powered resume matcher.

## Features

- **Authentication**: Secure login/register with JWT and bcrypt.
- **Dashboard**: Track total applications, interviews, offers, and rejections with Recharts.
- **Application Management**: Add, edit, view, and delete applications.
- **Kanban Board**: Drag-and-drop board for visual application tracking.
- **Resume Manager**: Upload and manage resumes (stored in Cloudinary).
- **AI Matcher**: Compare a resume to a job description to get a match score and actionable feedback using the OpenAI API.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router, Recharts, @hello-pangea/dnd
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Storage**: Cloudinary (Multer)
- **AI**: OpenAI API

## Setup Instructions

### 1. Clone & Install Dependencies

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Variables

Create a `.env` file in the `backend` directory based on the `.env.example` (or the provided `.env` template). You will need:
- MongoDB URI
- JWT Secret
- Cloudinary API Keys
- OpenAI API Key

### 3. Run the Application

Start the backend (from the `backend` directory):
```bash
npm run dev
```
*(Make sure you have `"dev": "nodemon server.js"` in your backend package.json scripts, or just run `npx nodemon server.js`)*

Start the frontend (from the `frontend` directory):
```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.
