const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

// In a real app this secret lives in an environment variable and never in the code.
const JWT_SECRET = process.env.JWT_SECRET || 'lab10-demo-secret';

// A hard-coded demo user (a real app would look the user up in a database and compare a hashed password).
const USER = { id: 1, username: 'nicholas', password: 'password123', role: 'student' };

// POST /api/login  ->  checks the credentials and returns a signed token
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username !== USER.username || password !== USER.password) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }
  const token = jwt.sign(
    { id: USER.id, username: USER.username, role: USER.role },
    JWT_SECRET,
    { expiresIn: '2m' } // short expiry so the demo can show an expired token
  );
  res.json({ token });
});

// Middleware: reads "Authorization: Bearer <token>" and verifies it
function verifyToken(req, res, next) {
  const header = req.headers['authorization'] || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }
  jwt.verify(token, JWT_SECRET, (err, payload) => {
    if (err) {
      return res.status(401).json({ message: err.name === 'TokenExpiredError' ? 'Token expired' : 'Invalid token' });
    }
    req.user = payload;
    next();
  });
}

// GET /api/profile  ->  protected route, only reachable with a valid token
app.get('/api/profile', verifyToken, (req, res) => {
  res.json({
    message: `Welcome back, ${req.user.username}! This data is only visible with a valid token.`,
    user: req.user,
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`JWT server running on http://localhost:${PORT}`));
