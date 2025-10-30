const express = require('express');
const app = express();

// Middleware 1: Request Logger
const loggerMiddleware = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next(); // Pass control to the next middleware or route handler
};

// Apply the logger middleware globally to all routes
app.use(loggerMiddleware);

// Middleware 2: Bearer Token Authentication
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const expectedToken = 'mysecrettoken';

  // Check if the header exists
  if (!authHeader) {
    return res.status(401).json({ message: 'Authorization header missing or incorrect' });
  }

  // Check if the header format is "Bearer <token>"
  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    return res.status(401).json({ message: 'Authorization header missing or incorrect' });
  }

  const token = parts[1];

  // Check if the token is correct
  if (token === expectedToken) {
    next(); // Token is valid, proceed to the protected route
  } else {
    // Token is invalid
    return res.status(401).json({ message: 'Authorization header missing or incorrect' });
  }
};

const PORT = 3000;

// We will add middleware and routes here

// --- Routes ---

// Route 1: Public Route (No auth middleware)
app.get('/public', (req, res) => {
  res.status(200).send('This is a public route. No authentication required.');
});

// Route 2: Protected Route (authMiddleware is applied here)
app.get('/protected', authMiddleware, (req, res) => {
  // This code will only run if authMiddleware calls next()
  res.status(200).send('You have accessed a protected route with a valid Bearer token!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});