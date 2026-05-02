const express = require('express');
const router = express.Router();
const { getClient } = require('../config/database');
const { isAuthenticated } = require('../middlewares/auth');

// Get dashboard analytics
router.get('/dashboard', isAuthenticated, async (req, res) => {
  const client = getClient();
  const userId = req.session.userId;

  try {
    // Get user's workspaces count
    const workspacesCount = await client.query(
      `SELECT COUNT(*) as count FROM workspace_members WHERE user_id = ${userId}`
    );

    // Get user's projects count
    const projectsCount = await client.query(
      `SELECT COUNT(DISTINCT p.id) as count 
       FROM projects p
       JOIN workspace_members wm ON p.workspace_id = wm.workspace_id
       WHERE wm.user_id = ${userId}`
    );

    // Get tasks statistics
    const tasksStats = await client.query(
      `SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN t.status = 'done' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN t.status = 'in_progress' THEN 1 ELSE 0 END) as in_progress,
        SUM(CASE WHEN t.status = 'todo' THEN 1 ELSE 0 END) as todo,
        SUM(CASE WHEN t.assigned_to = ${userId} THEN 1 ELSE 0 END) as assigned_to_me
       FROM tasks t
       JOIN projects p ON t.project_id = p.id
       JOIN workspace_members wm ON p.workspace_id = wm.workspace_id
       WHERE wm.user_id = ${userId}`
    );

    // Get recent activities
    const recentTasks = await client.query(
      `SELECT t.*, p.name as project_name, p.color as project_color
       FROM tasks t
       JOIN projects p ON t.project_id = p.id
       JOIN workspace_members wm ON p.workspace_id = wm.workspace_id
       WHERE wm.user_id = ${userId}
       ORDER BY t.updated_at DESC
       LIMIT 10`
    );

    // Calculate completion rate
    const stats = tasksStats[0] || { total: 0, completed: 0, in_progress: 0, todo: 0, assigned_to_me: 0 };
    const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

    res.json({
      summary: {
        workspaces: workspacesCount[0]?.count || 0,
        projects: projectsCount[0]?.count || 0,
        tasks: stats.total,
        completed_tasks: stats.completed,
        in_progress_tasks: stats.in_progress,
        todo_tasks: stats.todo,
        assigned_to_me: stats.assigned_to_me,
        completion_rate: completionRate
      },
      recent_tasks: recentTasks || []
    });
  } catch (error) {
    console.error('Get dashboard analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

// Get project analytics
router.get('/projects/:id', isAuthenticated, async (req, res) => {
  const client = getClient();
  const projectId = req.params.id;
  const userId = req.session.userId;

  try {
    // Verify access
    const projects = await client.query(
      `SELECT p.* FROM projects p
       JOIN workspace_members wm ON p.workspace_id = wm.workspace_id
       WHERE p.id = ${projectId} AND wm.user_id = ${userId}`
    );

    if (!projects || projects.length === 0) {
      return res.status(404).json({ error: 'Project not found' });
    }

    // Get tasks by status
    const tasksByStatus = await client.query(
      `SELECT 
        status,
        COUNT(*) as count
       FROM tasks
       WHERE project_id = ${projectId}
       GROUP BY status`
    );

    // Get tasks by priority
    const tasksByPriority = await client.query(
      `SELECT 
        priority,
        COUNT(*) as count
       FROM tasks
       WHERE project_id = ${projectId}
       GROUP BY priority`
    );

    // Get team members performance
    const teamPerformance = await client.query(
      `SELECT 
        u.id, u.name, u.avatar,
        COUNT(*) as total_tasks,
        SUM(CASE WHEN t.status = 'done' THEN 1 ELSE 0 END) as completed_tasks
       FROM tasks t
       LEFT JOIN users u ON t.assigned_to = u.id
       WHERE t.project_id = ${projectId} AND t.assigned_to IS NOT NULL
       GROUP BY u.id, u.name, u.avatar`
    );

    res.json({
      project: projects[0],
      tasks_by_status: tasksByStatus || [],
      tasks_by_priority: tasksByPriority || [],
      team_performance: teamPerformance || []
    });
  } catch (error) {
    console.error('Get project analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch project analytics' });
  }
});

// Get workspace analytics
router.get('/workspaces/:id', isAuthenticated, async (req, res) => {
  const client = getClient();
  const workspaceId = req.params.id;
  const userId = req.session.userId;

  try {
    // Verify membership
    const membership = await client.query(
      `SELECT * FROM workspace_members WHERE workspace_id = ${workspaceId} AND user_id = ${userId}`
    );

    if (!membership || membership.length === 0) {
      return res.status(403).json({ error: 'Access denied' });
    }

    // Get projects count
    const projectsCount = await client.query(
      `SELECT COUNT(*) as count FROM projects WHERE workspace_id = ${workspaceId}`
    );

    // Get tasks statistics
    const tasksStats = await client.query(
      `SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN t.status = 'done' THEN 1 ELSE 0 END) as completed,
        SUM(CASE WHEN t.status = 'in_progress' THEN 1 ELSE 0 END) as in_progress,
        SUM(CASE WHEN t.status = 'todo' THEN 1 ELSE 0 END) as todo
       FROM tasks t
       JOIN projects p ON t.project_id = p.id
       WHERE p.workspace_id = ${workspaceId}`
    );

    // Get members count
    const membersCount = await client.query(
      `SELECT COUNT(*) as count FROM workspace_members WHERE workspace_id = ${workspaceId}`
    );

    // Get projects with task counts
    const projects = await client.query(
      `SELECT 
        p.*,
        COUNT(t.id) as total_tasks,
        SUM(CASE WHEN t.status = 'done' THEN 1 ELSE 0 END) as completed_tasks
       FROM projects p
       LEFT JOIN tasks t ON p.id = t.project_id
       WHERE p.workspace_id = ${workspaceId}
       GROUP BY p.id, p.name, p.description, p.color, p.status, p.created_at, p.updated_at`
    );

    const stats = tasksStats[0] || { total: 0, completed: 0, in_progress: 0, todo: 0 };

    res.json({
      summary: {
        projects: projectsCount[0]?.count || 0,
        tasks: stats.total,
        completed_tasks: stats.completed,
        in_progress_tasks: stats.in_progress,
        todo_tasks: stats.todo,
        members: membersCount[0]?.count || 0
      },
      projects: projects || []
    });
  } catch (error) {
    console.error('Get workspace analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch workspace analytics' });
  }
});

module.exports = router;
