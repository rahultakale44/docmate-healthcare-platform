# DocMate Backend - Quick Start Guide

## Prerequisites

Before starting, make sure you have:
- **Node.js** (v14 or higher) installed
- **MongoDB** installed and running on your system
- **npm** package manager

## Step-by-Step Setup

### Step 1: Navigate to Backend Folder
```bash
cd backend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install:
- express
- mongoose
- dotenv
- cors
- bcryptjs
- jsonwebtoken
- nodemon (dev dependency)

### Step 3: Seed the Database
```bash
npm run seed
```

**Expected Output:**
```
MongoDB Connected: 127.0.0.1
Existing doctors deleted
12 doctors inserted successfully
Database seeded successfully!
```

### Step 4: Start the Server
```bash
npm run server
```

**Expected Output:**
```
Server running on port 5000
MongoDB Connected: 127.0.0.1
```

### Step 5: Test the API

Open your browser or use cURL to test:
```bash
curl http://localhost:5000
```

**Expected Response:**
```json
{
  "message": "DocMate API is running"
}
```

## Common Issues & Solutions

### Issue 1: MongoDB Connection Error
**Error:** `MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017`

**Solution:**
- Make sure MongoDB is installed
- Start MongoDB service:
  - **Windows:** Open MongoDB Compass or run `mongod` in terminal
  - **Mac:** `brew services start mongodb-community`
  - **Linux:** `sudo systemctl start mongod`

### Issue 2: Port Already in Use
**Error:** `EADDRINUSE: address already in use :::5000`

**Solution:**
- Change the PORT in `.env` file to another port (e.g., 5001)
- Or kill the process using port 5000

### Issue 3: JWT_SECRET Error
**Error:** `secretOrPrivateKey must have a value`

**Solution:**
- Make sure `.env` file exists in backend folder
- Check that `JWT_SECRET` is defined in `.env`

## Quick API Test

### 1. Register a User
```bash
curl -X POST http://localhost:5000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"test123"}'
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

Save the `token` from the response!

### 3. Get All Doctors
```bash
curl http://localhost:5000/api/doctors
```

### 4. Get User Profile (Protected)
```bash
curl http://localhost:5000/api/user/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run server in production mode |
| `npm run server` | Run server with nodemon (auto-restart) |
| `npm run seed` | Seed database with doctors |

## Next Steps

1. ✅ Backend is running
2. ✅ Database is seeded
3. ✅ API endpoints are working
4. 🔜 Connect frontend to backend
5. 🔜 Test user registration/login flow
6. 🔜 Test appointment booking

## Environment Variables

Located in `.env` file:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/docmate
JWT_SECRET=docmate_secret_key_change_later
```

**Security Note:** Change `JWT_SECRET` to a strong random string in production!

## Stopping the Server

Press `Ctrl + C` in the terminal where the server is running.

## Need Help?

Check the main `README.md` for detailed API documentation and examples.
