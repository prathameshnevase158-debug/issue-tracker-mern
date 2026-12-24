# Issue Tracker – MERN Project Management App

A Jira-style project and bug tracking application built with React, Tailwind CSS, Express, MongoDB and JWT.

## Requirements
- Node.js 18+ and npm
- MongoDB local instance or MongoDB Atlas connection string

## Setup
1. Copy `server/.env.example` to `server/.env` and set `MONGO_URI` and a long `JWT_SECRET`.
2. Install dependencies: `npm run install:all` (or run `npm install` in `server` and `client`).
3. Start both apps from the root: `npm run dev`. Frontend: http://localhost:5173; API: http://localhost:5000.
4. Register the first account. The first registered user is automatically Admin. Later users are Developers by default; Admins/Managers can change roles in project membership.

## Features
JWT authentication, project CRUD and membership, issue CRUD and assignment, role-based permissions, drag/drop Kanban, comments and replies, filters/search, screenshot/file attachments, responsive dashboard and toast feedback.

## Roles
- Admin: full access, manage projects and member roles.
- Manager: create/manage projects and tickets, assign members.
- Developer: create/update tickets and comment; can update status.
- Viewer: read-only access and comments.

## API
Base URL `/api`. Health: `GET /api/health`. Auth: `/api/auth`; projects: `/api/projects`; tickets: `/api/tickets`; comments: `/api/comments`. Uploaded files are served from `/uploads`.

## Deployment
Deploy `server` and `client` separately. Set server environment variables on the host; set client `VITE_API_URL` to the deployed API origin (without trailing slash). Configure CORS using `CLIENT_URL`. Never commit `.env`.

## Notes
Socket.io is listed as an optional enhancement in the supplied brief and is not required for the core application.
