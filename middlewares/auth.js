// Authentication middleware
function isAuthenticated(req, res, next) {
  if (req.session && req.session.userId) {
    return next();
  }
  
  return res.status(401).json({ 
    error: 'Unauthorized', 
    message: 'Please login to access this resource' 
  });
}

// Role-based authorization middleware
function hasRole(...roles) {
  return (req, res, next) => {
    if (!req.session || !req.session.userRole) {
      return res.status(401).json({ 
        error: 'Unauthorized', 
        message: 'Please login to access this resource' 
      });
    }

    if (roles.includes(req.session.userRole)) {
      return next();
    }

    return res.status(403).json({ 
      error: 'Forbidden', 
      message: 'You do not have permission to access this resource' 
    });
  };
}

// Workspace member verification middleware
async function isWorkspaceMember(req, res, next) {
  const { getClient } = require('../config/database');
  const client = getClient();
  const workspaceId = req.params.workspaceId || req.body.workspace_id;
  const userId = req.session.userId;

  try {
    const result = await client.query(
      `SELECT * FROM workspace_members WHERE workspace_id = ${workspaceId} AND user_id = ${userId}`
    );

    if (!result || result.length === 0) {
      return res.status(403).json({ 
        error: 'Forbidden', 
        message: 'You are not a member of this workspace' 
      });
    }

    req.workspaceMember = result[0];
    next();
  } catch (error) {
    console.error('Error checking workspace membership:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  isAuthenticated,
  hasRole,
  isWorkspaceMember
};
