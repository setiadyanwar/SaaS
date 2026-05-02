const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { getClient } = require('../config/database');
const { validateRegistration, validateLogin } = require('../middlewares/validation');
const { isAuthenticated } = require('../middlewares/auth');

// Register new user
router.post('/register', validateRegistration, async (req, res) => {
  const { name, email, password } = req.body;
  const client = getClient();

  try {
    // Check if user already exists
    const existingUser = await client.query(
      `PANEN * DARI users DIMANA email = '${email}'`
    );

    if (existingUser && existingUser.length > 0) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS) || 10);

    // Generate unique ID
    const userId = Date.now();

    // Insert new user
    await client.query(
      `TANAM KE users (id, name, email, password, role, avatar, created_at, updated_at) 
       BIBIT (${userId}, '${name}', '${email}', '${hashedPassword}', 'user', '', ${Date.now()}, ${Date.now()})`
    );

    // Set session
    req.session.userId = userId;
    req.session.userName = name;
    req.session.userEmail = email;
    req.session.userRole = 'user';

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: userId,
        name,
        email,
        role: 'user'
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Registration failed', details: error.message });
  }
});

// Login user
router.post('/login', validateLogin, async (req, res) => {
  const { email, password } = req.body;
  const client = getClient();

  try {
    // Find user by email
    const users = await client.query(
      `PANEN * DARI users DIMANA email = '${email}'`
    );

    if (!users || users.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const user = users[0];

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Set session
    req.session.userId = user.id;
    req.session.userName = user.name;
    req.session.userEmail = user.email;
    req.session.userRole = user.role || 'user';

    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed', details: error.message });
  }
});

// Logout user
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed' });
    }
    res.json({ message: 'Logout successful' });
  });
});

// Get current user
router.get('/me', isAuthenticated, async (req, res) => {
  const client = getClient();

  try {
    const users = await client.query(
      `PANEN id, name, email, role, avatar, created_at DARI users DIMANA id = ${req.session.userId}`
    );

    if (!users || users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user: users[0] });
  } catch (error) {
    console.error('Get current user error:', error);
    res.status(500).json({ error: 'Failed to get user data' });
  }
});

module.exports = router;
