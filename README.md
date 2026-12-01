# BookSwap Community

A full-stack book swapping platform built with React, Node.js, Express, and MongoDB.

## Features
- Register and log in (JWT authentication)
- Browse, search, and filter books
- Add, edit, and remove your own listings
- Send swap requests to book owners
- Accept or decline incoming requests
- View your listings and swap requests in a dashboard
- Responsive React interface

## Requirements
- Node.js 18+
- MongoDB Community Server or a MongoDB Atlas connection
- npm

## Setup

### 1. Backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and fill in:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/bookswap
JWT_SECRET=replace_this_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
```
Start the API:
```bash
npm run dev
```

### 2. Frontend
Open another terminal:
```bash
cd client
npm install
```
Copy `client/.env.example` to `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start React:
```bash
npm run dev
```
Open the URL shown by Vite (normally http://localhost:5173).

## Project structure
```text
book-swap-project/
├── client/             React + Vite frontend
└── server/              Express REST API
    ├── src/
    │   ├── config/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   └── server.js
    └── .env.example
```

## API routes
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/books`
- `GET /api/books/:id`
- `POST /api/books` (auth)
- `PUT /api/books/:id` (owner auth)
- `DELETE /api/books/:id` (owner auth)
- `POST /api/requests` (auth)
- `GET /api/requests/mine` (auth)
- `PATCH /api/requests/:id` (owner auth; accept/decline)

## Notes
- Never commit `.env` files or real secrets.
- This is a project starter with working core flows. For production deployment, add email verification, rate limiting, image uploads, stronger validation, logging, and deployment configuration.
