# Authentication API - Sample Documentation

## Setup Instructions

1. Install MongoDB locally or use MongoDB Atlas
2. Update `.env` file with your MongoDB URI and JWT secret
3. Run `npm install` to install dependencies
4. Run `npm start` to start the server

## API Endpoints

### POST /api/register
Register a new user with email and password.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com"
  }
}
```

### POST /api/login
Login with credentials and receive JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2NTc...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "email": "user@example.com"
  }
}
```

## Sample MongoDB Document

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "email": "user@example.com",
  "password": "$2b$10$rKvvKJt8Z9qT3ZcFpQ8Zr.XvGzH2mY8qF...",
  "createdAt": "2025-11-16T10:30:00.000Z",
  "updatedAt": "2025-11-16T10:30:00.000Z"
}
```

## Sample JWT Token (decoded)

```json
{
  "userId": "507f1f77bcf86cd799439011",
  "email": "user@example.com",
  "iat": 1700134200,
  "exp": 1700220600
}
```

## Verification Points ✅

- ✅ **bcrypt.hash()** - Used in `/register` endpoint to hash passwords
- ✅ **bcrypt.compare()** - Used in `/login` endpoint to validate passwords
- ✅ **jwt.sign()** - Used in `/login` endpoint to create JWT tokens
- ✅ **MongoDB schema** - Defined in `models/User.js` with proper validation
- ✅ **No hard-coded secrets** - Using environment variables in `.env` file
- ✅ **Clean error responses** - Proper error handling with meaningful messages
- ✅ **Minimal routing** - Clean route structure in `routes/auth.js`
