const express = require('express');
const router = express.Router();
const { getClient } = require('../config/database');
const { isAuthenticated } = require('../middlewares/auth');
const { validateTask } = require('../middlewares/validation');

// Get all tasks
router.get('/', isAuthenticated, async (req, res) => {
  const client = getClient();
  const userId = req.session.userId;
  const { project_id, status, assigned_to } = req.query;

  try {
    let query = `
      SELECT t.*, p.name as project_name, p.color as project_color,
             u.name as assignee_name, u.avatar as assignee_avatar
      FROM tasks t
      JOIN projects p ON t.project_id = p.id
      JOIN workspace_members wm ON p.workspace_id = wm.workspace_id
      LEFT JOIN users u ON t.assigned_to = u.id
      WHERE wm.user_id = ${userId}
    `;

    if (project_id) {
      query += ` AND t.project_id = ${project_id}`;
    }

    if (status) {
      query += ` AND t.status = '${status}'`;
    }

    if (assigned_to) {
      query += ` AND t.assigned_to = ${assigned_to}`;
    }

    query += ` ORDER BY t.created_at DESC`;

    const tasks = await client.query(query);

    res.json({ tasks: tasks || [] });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// Get single task
router.get('/:id', isAuthenticated, async (req, res) => {
  const client = getClient();
  const taskId = req.params.id;
  const userId = req.session.userId;

  try {
    const tasks = await client.query(
      `SELECT t.*, p.name as project_name, p.color as project_color,
              u.name as assignee_name, u.avatar as assignee_avatar,
              creator.name as creator_name
       FROM tasks t
       JOIN projects p ON t.project_id = p.id
       JOIN workspace_members wm ON p.workspace_id = wm.workspace_id
       LEFT JOIN users u ON t.assigned_to = u.id
       LEFT JOIN users creator ON t.created_by = creator.id
       WHERE t.id = ${taskId} AND wm.user_id = ${userId}`
    );

    if (!tasks || tasks.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Get comments
    const comments = await client.query(
      `SELECT tc.*, u.name as user_name, u.avatar as user_avatar
       FROM task_comments tc
       JOIN users u ON tc.user_id = u.id
       WHERE tc.task_id = ${taskId}
       ORDER BY tc.created_at ASC`
    );

    const task = tasks[0];
    task.comments = comments || [];

    res.json({ task });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({ error: 'Failed to fetch task' });
  }
});

// Create new task
router.post('/', isAuthenticated, validateTask, async (req, res) => {
  const client = getClient();
  const { title, description, project_id, assigned_to, priority, due_date, status } = req.body;
  const userId = req.session.userId;

  try {
    // Verify user has access to project
    const projects = await client.query(
      `SELECT p.* FROM projects p
       JOIN workspace_members wm ON p.workspace_id = wm.workspace_id
       WHERE p.id = ${project_id} AND wm.user_id = ${userId}`
    );

    if (!projects || projects.length === 0) {
      return res.status(403).json({ error: 'Access denied to this project' });
    }

    const taskId = Date.now();
    const now = Date.now();

    await client.query(
      `INSERT INTO tasks (id, title, description, project_id, assigned_to, priority, status, due_date, created_by, created_at, updated_at)
       VALUES (${taskId}, '${title}', '${description || ''}', ${project_id}, ${assigned_to || 'NULL'}, '${priority || 'medium'}', '${status || 'todo'}', ${due_date || 'NULL'}, ${userId}, ${now}, ${now})`
    );

    res.status(201).json({
      message: 'Task created successfully',
      task: {
        id: taskId,
        title,
        description,
        project_id,
        assigned_to,
        priority: priority || 'medium',
        status: status || 'todo',
        created_at: now
      }
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// Update task
router.put('/:id', isAuthenticated, validateTask, async (req, res) => {
  const client = getClient();
  const taskId = req.params.id;
  const { title, description, assigned_to, priority, status, due_date } = req.body;
  const userId = req.session.userId;

  try {
    // Verify access
    const tasks = await client.query(
      `SELECT t.* FROM tasks t
       JOIN projects p ON t.project_id = p.id
       JOIN workspace_members wm ON p.workspace_id = wm.workspace_id
       WHERE t.id = ${taskId} AND wm.user_id = ${userId}`
    );

    if (!tasks || tasks.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    await client.query(
      `UPDATE tasks 
       SET title = '${title}', 
           description = '${description || ''}',
           assigned_to = ${assigned_to || 'NULL'},
           priority = '${priority || 'medium'}',
           status = '${status || 'todo'}',
           due_date = ${due_date || 'NULL'},
           updated_at = ${Date.now()}
       WHERE id = ${taskId}`
    );

    res.json({ message: 'Task updated successfully' });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// Update task status only
router.patch('/:id/status', isAuthenticated, async (req, res) => {
  const client = getClient();
  const taskId = req.params.id;
  const { status } = req.body;

  const validStatuses = ['todo', 'in_progress', 'done'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  try {
    await client.query(
      `UPDATE tasks SET status = '${status}', updated_at = ${Date.now()} WHERE id = ${taskId}`
    );

    res.json({ message: 'Task status updated successfully' });
  } catch (error) {
    console.error('Update task status error:', error);
    res.status(500).json({ error: 'Failed to update task status' });
  }
});

// Delete task
router.delete('/:id', isAuthenticated, async (req, res) => {
  const client = getClient();
  const taskId = req.params.id;
  const userId = req.session.userId;

  try {
    // Verify access
    const tasks = await client.query(
      `SELECT t.* FROM tasks t
       JOIN projects p ON t.project_id = p.id
       JOIN workspace_members wm ON p.workspace_id = wm.workspace_id
       WHERE t.id = ${taskId} AND wm.user_id = ${userId}`
    );

    if (!tasks || tasks.length === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Delete comments
    await client.query(`DELETE FROM task_comments WHERE task_id = ${taskId}`);

    // Delete task
    await client.query(`DELETE FROM tasks WHERE id = ${taskId}`);

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

// Add comment to task
router.post('/:id/comments', isAuthenticated, async (req, res) => {
  const client = getClient();
  const taskId = req.params.id;
  const { comment } = req.body;
  const userId = req.session.userId;

  if (!comment || comment.trim().length === 0) {
    return res.status(400).json({ error: 'Comment is required' });
  }

  try {
    const commentId = Date.now();
    const now = Date.now();

    await client.query(
      `INSERT INTO task_comments (id, task_id, user_id, comment, created_at)
       VALUES (${commentId}, ${taskId}, ${userId}, '${comment}', ${now})`
    );

    res.status(201).json({ message: 'Comment added successfully' });
  } catch (error) {
    console.error('Add comment error:', error);
    res.status(500).json({ error: 'Failed to add comment' });
  }
});

module.exports = router;
