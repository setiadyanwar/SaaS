// Input validation middleware

function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function validatePassword(password) {
  // At least 8 characters
  return password && password.length >= 8;
}

function sanitizeInput(input) {
  if (typeof input !== 'string') return input;
  
  // Basic XSS prevention
  return input
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

// Validation middleware for user registration
function validateRegistration(req, res, next) {
  const { name, email, password } = req.body;

  if (!name || name.trim().length === 0) {
    return res.status(400).json({ error: 'Name is required' });
  }

  if (!email || !validateEmail(email)) {
    return res.status(400).json({ error: 'Valid email is required' });
  }

  if (!password || !validatePassword(password)) {
    return res.status(400).json({ 
      error: 'Password must be at least 8 characters long' 
    });
  }

  // Sanitize inputs
  req.body.name = sanitizeInput(name.trim());
  req.body.email = email.toLowerCase().trim();

  next();
}

// Validation middleware for login
function validateLogin(req, res, next) {
  const { email, password } = req.body;

  if (!email || !validateEmail(email)) {
    return res.status(400).json({ error: 'Valid email is required' });
  }

  if (!password) {
    return res.status(400).json({ error: 'Password is required' });
  }

  req.body.email = email.toLowerCase().trim();

  next();
}

// Validation middleware for workspace creation
function validateWorkspace(req, res, next) {
  const { name } = req.body;

  if (!name || name.trim().length === 0) {
    return res.status(400).json({ error: 'Workspace name is required' });
  }

  if (name.length > 100) {
    return res.status(400).json({ 
      error: 'Workspace name must not exceed 100 characters' 
    });
  }

  req.body.name = sanitizeInput(name.trim());
  if (req.body.description) {
    req.body.description = sanitizeInput(req.body.description.trim());
  }

  next();
}

// Validation middleware for project creation
function validateProject(req, res, next) {
  const { name, workspace_id } = req.body;

  if (!name || name.trim().length === 0) {
    return res.status(400).json({ error: 'Project name is required' });
  }

  if (!workspace_id) {
    return res.status(400).json({ error: 'Workspace ID is required' });
  }

  req.body.name = sanitizeInput(name.trim());
  if (req.body.description) {
    req.body.description = sanitizeInput(req.body.description.trim());
  }

  next();
}

// Validation middleware for task creation
function validateTask(req, res, next) {
  const { title, project_id } = req.body;

  if (!title || title.trim().length === 0) {
    return res.status(400).json({ error: 'Task title is required' });
  }

  if (!project_id) {
    return res.status(400).json({ error: 'Project ID is required' });
  }

  const validStatuses = ['todo', 'in_progress', 'done'];
  if (req.body.status && !validStatuses.includes(req.body.status)) {
    return res.status(400).json({ 
      error: 'Invalid status. Must be: todo, in_progress, or done' 
    });
  }

  const validPriorities = ['low', 'medium', 'high'];
  if (req.body.priority && !validPriorities.includes(req.body.priority)) {
    return res.status(400).json({ 
      error: 'Invalid priority. Must be: low, medium, or high' 
    });
  }

  req.body.title = sanitizeInput(title.trim());
  if (req.body.description) {
    req.body.description = sanitizeInput(req.body.description.trim());
  }

  next();
}

module.exports = {
  validateRegistration,
  validateLogin,
  validateWorkspace,
  validateProject,
  validateTask,
  sanitizeInput,
  validateEmail,
  validatePassword
};
