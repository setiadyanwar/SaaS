const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { getClient } = require('../config/database');
const { isAuthenticated } = require('../middlewares/auth');

// Get user profile
router.get('/profile', isAuthenticated, async (req, res) => {
  const client = getClient();
  const userId = req.session.userId;

  try {
    const users = await client.query(
      `SELECT id, name, email, role, avatar, created_at FROM users WHERE id = ${userId}`
    );

    if (!users || users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user: users[0] });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Failed to get profile' });
  }
});

// Update user profile
router.put('/profile', isAuthenticated, async (req, res) => {
  const client = getClient();
  const userId = req.session.userId;
  const { name, avatar } = req.body;

  if (!name || name.trim().length === 0) {
    return res.status(400).json({ error: 'Name is required' });
  }

  try {
    await client.query(
      `UPDATE users SET name = '${name}', avatar = '${avatar || ''}', updated_at = ${Date.now()} WHERE id = ${userId}`
    );

    req.session.userName = name;

    res.json({ message: 'Profile updated successfully' });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Change password
router.put('/password', isAuthenticated, async (req, res) => {
  const client = getClient();
  const userId = req.session.userId;
  const { current_password, new_password } = req.body;

  if (!current_password || !new_password) {
    return res.status(400).json({ error: 'Current and new password are required' });
  }

  if (new_password.length < 8) {
    return res.status(400).json({ error: 'New password must be at least 8 characters' });
  }

  try {
    const users = await client.query(`SELECT * FROM users WHERE id = ${userId}`);

    if (!users || users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = users[0];

    // Verify current password
    const isValid = await bcrypt.compare(current_password, user.password);

    if (!isValid) {
      return res.status(400).json({ error: 'Current password is incorrect' });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(new_password, parseInt(process.env.BCRYPT_ROUNDS) || 10);

    await client.query(
      `UPDATE users SET password = '${hashedPassword}', updated_at = ${Date.now()} WHERE id = ${userId}`
    );

    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ error: 'Failed to change password' });
  }
});

// Search users (for inviting to workspaces)
router.get('/search', isAuthenticated, async (req, res) => {
  const client = getClient();
  const { q } = req.query;

  if (!q || q.trim().length < 2) {
    return res.status(400).json({ error: 'Search query must be at least 2 characters' });
  }

  try {
    const users = await client.query(
      `SELECT id, name, email, avatar FROM users WHERE name LIKE '%${q}%' OR email LIKE '%${q}%' LIMIT 10`
    );

    res.json({ users: users || [] });
  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({ error: 'Failed to search users' });
  }
});

module.exports = router;
