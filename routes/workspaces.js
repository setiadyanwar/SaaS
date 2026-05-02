const express = require('express');
const router = express.Router();
const { getClient } = require('../config/database');
const { isAuthenticated } = require('../middlewares/auth');
const { validateWorkspace } = require('../middlewares/validation');

// Get all workspaces for current user
router.get('/', isAuthenticated, async (req, res) => {
  const client = getClient();
  const userId = req.session.userId;

  try {
    // Get workspaces where user is a member
    const workspaces = await client.query(
      `SELECT w.*, wm.role as member_role, wm.joined_at
       FROM workspaces w
       JOIN workspace_members wm ON w.id = wm.workspace_id
       WHERE wm.user_id = ${userId}
       ORDER BY w.created_at DESC`
    );

    res.json({ workspaces: workspaces || [] });
  } catch (error) {
    console.error('Get workspaces error:', error);
    res.status(500).json({ error: 'Failed to fetch workspaces' });
  }
});

// Get single workspace
router.get('/:id', isAuthenticated, async (req, res) => {
  const client = getClient();
  const workspaceId = req.params.id;
  const userId = req.session.userId;

  try {
    // Check if user is member
    const membership = await client.query(
      `SELECT * FROM workspace_members WHERE workspace_id = ${workspaceId} AND user_id = ${userId}`
    );

    if (!membership || membership.length === 0) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Get workspace details
    const workspaces = await client.query(
      `SELECT * FROM workspaces WHERE id = ${workspaceId}`
    );

    if (!workspaces || workspaces.length === 0) {
      return res.status(404).json({ error: 'Workspace not found' });
    }

    // Get members
    const members = await client.query(
      `SELECT u.id, u.name, u.email, u.avatar, wm.role, wm.joined_at
       FROM workspace_members wm
       JOIN users u ON wm.user_id = u.id
       WHERE wm.workspace_id = ${workspaceId}`
    );

    const workspace = workspaces[0];
    workspace.members = members || [];

    res.json({ workspace });
  } catch (error) {
    console.error('Get workspace error:', error);
    res.status(500).json({ error: 'Failed to fetch workspace' });
  }
});

// Create new workspace
router.post('/', isAuthenticated, validateWorkspace, async (req, res) => {
  const client = getClient();
  const { name, description } = req.body;
  const userId = req.session.userId;

  try {
    const workspaceId = Date.now();
    const now = Date.now();

    // Create workspace
    await client.query(
      `INSERT INTO workspaces (id, name, description, owner_id, created_at, updated_at)
       VALUES (${workspaceId}, '${name}', '${description || ''}', ${userId}, ${now}, ${now})`
    );

    // Add creator as admin member
    await client.query(
      `INSERT INTO workspace_members (id, workspace_id, user_id, role, joined_at)
       VALUES (${Date.now()}, ${workspaceId}, ${userId}, 'admin', ${now})`
    );

    res.status(201).json({
      message: 'Workspace created successfully',
      workspace: {
        id: workspaceId,
        name,
        description,
        owner_id: userId,
        created_at: now
      }
    });
  } catch (error) {
    console.error('Create workspace error:', error);
    res.status(500).json({ error: 'Failed to create workspace' });
  }
});

// Update workspace
router.put('/:id', isAuthenticated, validateWorkspace, async (req, res) => {
  const client = getClient();
  const workspaceId = req.params.id;
  const { name, description } = req.body;
  const userId = req.session.userId;

  try {
    // Check if user is admin
    const membership = await client.query(
      `SELECT * FROM workspace_members 
       WHERE workspace_id = ${workspaceId} AND user_id = ${userId} AND role = 'admin'`
    );

    if (!membership || membership.length === 0) {
      return res.status(403).json({ error: 'Only admins can update workspace' });
    }

    // Update workspace
    await client.query(
      `UPDATE workspaces 
       SET name = '${name}', description = '${description || ''}', updated_at = ${Date.now()}
       WHERE id = ${workspaceId}`
    );

    res.json({ message: 'Workspace updated successfully' });
  } catch (error) {
    console.error('Update workspace error:', error);
    res.status(500).json({ error: 'Failed to update workspace' });
  }
});

// Delete workspace
router.delete('/:id', isAuthenticated, async (req, res) => {
  const client = getClient();
  const workspaceId = req.params.id;
  const userId = req.session.userId;

  try {
    // Check if user is owner
    const workspaces = await client.query(
      `SELECT * FROM workspaces WHERE id = ${workspaceId} AND owner_id = ${userId}`
    );

    if (!workspaces || workspaces.length === 0) {
      return res.status(403).json({ error: 'Only workspace owner can delete' });
    }

    // Delete workspace members
    await client.query(`DELETE FROM workspace_members WHERE workspace_id = ${workspaceId}`);

    // Delete workspace
    await client.query(`DELETE FROM workspaces WHERE id = ${workspaceId}`);

    res.json({ message: 'Workspace deleted successfully' });
  } catch (error) {
    console.error('Delete workspace error:', error);
    res.status(500).json({ error: 'Failed to delete workspace' });
  }
});

// Invite member to workspace
router.post('/:id/members', isAuthenticated, async (req, res) => {
  const client = getClient();
  const workspaceId = req.params.id;
  const { email, role } = req.body;
  const userId = req.session.userId;

  try {
    // Check if requester is admin
    const membership = await client.query(
      `SELECT * FROM workspace_members 
       WHERE workspace_id = ${workspaceId} AND user_id = ${userId} AND role = 'admin'`
    );

    if (!membership || membership.length === 0) {
      return res.status(403).json({ error: 'Only admins can invite members' });
    }

    // Find user by email
    const users = await client.query(`SELECT * FROM users WHERE email = '${email}'`);

    if (!users || users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const invitedUser = users[0];

    // Check if already member
    const existing = await client.query(
      `SELECT * FROM workspace_members 
       WHERE workspace_id = ${workspaceId} AND user_id = ${invitedUser.id}`
    );

    if (existing && existing.length > 0) {
      return res.status(400).json({ error: 'User is already a member' });
    }

    // Add member
    await client.query(
      `INSERT INTO workspace_members (id, workspace_id, user_id, role, joined_at)
       VALUES (${Date.now()}, ${workspaceId}, ${invitedUser.id}, '${role || 'member'}', ${Date.now()})`
    );

    res.status(201).json({ message: 'Member added successfully' });
  } catch (error) {
    console.error('Add member error:', error);
    res.status(500).json({ error: 'Failed to add member' });
  }
});

module.exports = router;
