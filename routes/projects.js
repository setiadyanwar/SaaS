const express = require('express');
const router = express.Router();
const { getClient } = require('../config/database');
const { isAuthenticated } = require('../middlewares/auth');
const { validateProject } = require('../middlewares/validation');

// Get all projects
router.get('/', isAuthenticated, async (req, res) => {
  const client = getClient();
  const userId = req.session.userId;
  const { workspace_id } = req.query;

  try {
    let query = `
      SELECT p.*, w.name as workspace_name
      FROM projects p
      JOIN workspaces w ON p.workspace_id = w.id
      JOIN workspace_members wm ON w.id = wm.workspace_id
      WHERE wm.user_id = ${userId}
    `;

    if (workspace_id) {
      query += ` AND p.workspace_id = ${workspace_id}`;
    }

    query += ` ORDER BY p.created_at DESC`;

    const projects = await client.query(query);

    res.json({ projects: projects || [] });
  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
});

// Get single project
router.get('/:id', isAuthenticated, async (req, res) => {
  const client = getClient();
  const projectId = req.params.id;
  const userId = req.session.userId;

  try {
    const projects = await client.query(
      `SELECT p.*, w.name as workspace_name
       FROM projects p
       JOIN workspaces w ON p.workspace_id = w.id
       JOIN workspace_members wm ON w.id = wm.workspace_id
       WHERE p.id = ${projectId} AND wm.user_id = ${userId}`
    );

    if (!projects || projects.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Get task statistics
    const stats = await client.query(
      `SELECT 
        COUNT(*) as total_tasks,
        SUM(CASE WHEN status = 'done' THEN 1 ELSE 0 END) as completed_tasks,
        SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as in_progress_tasks,
        SUM(CASE WHEN status = 'todo' THEN 1 ELSE 0 END) as todo_tasks
       FROM tasks
       WHERE project_id = ${projectId}`
    );

    const project = projects[0];
    project.stats = stats && stats.length > 0 ? stats[0] : {
      total_tasks: 0,
      completed_tasks: 0,
      in_progress_tasks: 0,
      todo_tasks: 0
    };

    res.json({ project });
  } catch (error) {
    console.error('Get project error:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

// Create new project
router.post('/', isAuthenticated, validateProject, async (req, res) => {
  const client = getClient();
  const { name, description, workspace_id, color } = req.body;
  const userId = req.session.userId;

  try {
    // Verify user is workspace member
    const membership = await client.query(
      `SELECT * FROM workspace_members WHERE workspace_id = ${workspace_id} AND user_id = ${userId}`
    );

    if (!membership || membership.length === 0) {
      return res.status(403).json({ error: 'You are not a member of this workspace' });
    }

    const projectId = Date.now();
    const now = Date.now();

    await client.query(
      `INSERT INTO projects (id, name, description, workspace_id, color, status, created_by, created_at, updated_at)
       VALUES (${projectId}, '${name}', '${description || ''}', ${workspace_id}, '${color || '#3B82F6'}', 'active', ${userId}, ${now}, ${now})`
    );

    res.status(201).json({
      message: 'Project created successfully',
      project: {
        id: projectId,
        name,
        description,
        workspace_id,
        color,
        status: 'active',
        created_at: now
      }
    });
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({ error: 'Failed to create project' });
  }
});

// Update project
router.put('/:id', isAuthenticated, validateProject, async (req, res) => {
  const client = getClient();
  const projectId = req.params.id;
  const { name, description, color, status } = req.body;
  const userId = req.session.userId;

  try {
    // Verify user has access
    const projects = await client.query(
      `SELECT p.* FROM projects p
       JOIN workspace_members wm ON p.workspace_id = wm.workspace_id
       WHERE p.id = ${projectId} AND wm.user_id = ${userId}`
    );

    if (!projects || projects.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }

    await client.query(
      `UPDATE projects 
       SET name = '${name}', 
           description = '${description || ''}', 
           color = '${color || '#3B82F6'}',
           status = '${status || 'active'}',
           updated_at = ${Date.now()}
       WHERE id = ${projectId}`
    );

    res.json({ message: 'Project updated successfully' });
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({ error: 'Failed to update project' });
  }
});

// Delete project
router.delete('/:id', isAuthenticated, async (req, res) => {
  const client = getClient();
  const projectId = req.params.id;
  const userId = req.session.userId;

  try {
    // Verify user has admin access
    const projects = await client.query(
      `SELECT p.* FROM projects p
       JOIN workspace_members wm ON p.workspace_id = wm.workspace_id
       WHERE p.id = ${projectId} AND wm.user_id = ${userId} AND wm.role = 'admin'`
    );

    if (!projects || projects.length === 0) {
      return res.status(403).json({ error: 'Only workspace admins can delete projects' });
    }

    // Delete related tasks
    await client.query(`DELETE FROM task_comments WHERE task_id IN (SELECT id FROM tasks WHERE project_id = ${projectId})`);
    await client.query(`DELETE FROM tasks WHERE project_id = ${projectId}`);

    // Delete project
    await client.query(`DELETE FROM projects WHERE id = ${projectId}`);

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({ error: 'Failed to delete project' });
  }
});

module.exports = router;
