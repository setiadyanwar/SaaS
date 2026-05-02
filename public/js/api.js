// API Helper Functions

const API_BASE = '';

// Generic fetch wrapper
async function apiFetch(url, options = {}) {
    const defaultOptions = {
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        },
        credentials: 'same-origin',
        ...options
    };

    try {
        const response = await fetch(API_BASE + url, defaultOptions);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Request failed');
        }

        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Authentication API
const authAPI = {
    login: (email, password) => 
        apiFetch('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password })
        }),
    
    register: (name, email, password) =>
        apiFetch('/api/auth/register', {
            method: 'POST',
            body: JSON.stringify({ name, email, password })
        }),
    
    logout: () =>
        apiFetch('/api/auth/logout', { method: 'POST' }),
    
    getMe: () =>
        apiFetch('/api/auth/me')
};

// Workspaces API
const workspacesAPI = {
    getAll: () =>
        apiFetch('/api/workspaces'),
    
    getById: (id) =>
        apiFetch(`/api/workspaces/${id}`),
    
    create: (name, description) =>
        apiFetch('/api/workspaces', {
            method: 'POST',
            body: JSON.stringify({ name, description })
        }),
    
    update: (id, name, description) =>
        apiFetch(`/api/workspaces/${id}`, {
            method: 'PUT',
            body: JSON.stringify({ name, description })
        }),
    
    delete: (id) =>
        apiFetch(`/api/workspaces/${id}`, { method: 'DELETE' }),
    
    addMember: (id, email, role) =>
        apiFetch(`/api/workspaces/${id}/members`, {
            method: 'POST',
            body: JSON.stringify({ email, role })
        })
};

// Projects API
const projectsAPI = {
    getAll: (workspaceId = null) => {
        const query = workspaceId ? `?workspace_id=${workspaceId}` : '';
        return apiFetch(`/api/projects${query}`);
    },
    
    getById: (id) =>
        apiFetch(`/api/projects/${id}`),
    
    create: (projectData) =>
        apiFetch('/api/projects', {
            method: 'POST',
            body: JSON.stringify(projectData)
        }),
    
    update: (id, projectData) =>
        apiFetch(`/api/projects/${id}`, {
            method: 'PUT',
            body: JSON.stringify(projectData)
        }),
    
    delete: (id) =>
        apiFetch(`/api/projects/${id}`, { method: 'DELETE' })
};

// Tasks API
const tasksAPI = {
    getAll: (filters = {}) => {
        const query = new URLSearchParams(filters).toString();
        return apiFetch(`/api/tasks${query ? '?' + query : ''}`);
    },
    
    getById: (id) =>
        apiFetch(`/api/tasks/${id}`),
    
    create: (taskData) =>
        apiFetch('/api/tasks', {
            method: 'POST',
            body: JSON.stringify(taskData)
        }),
    
    update: (id, taskData) =>
        apiFetch(`/api/tasks/${id}`, {
            method: 'PUT',
            body: JSON.stringify(taskData)
        }),
    
    updateStatus: (id, status) =>
        apiFetch(`/api/tasks/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status })
        }),
    
    delete: (id) =>
        apiFetch(`/api/tasks/${id}`, { method: 'DELETE' }),
    
    addComment: (id, comment) =>
        apiFetch(`/api/tasks/${id}/comments`, {
            method: 'POST',
            body: JSON.stringify({ comment })
        })
};

// Analytics API
const analyticsAPI = {
    getDashboard: () =>
        apiFetch('/api/analytics/dashboard'),
    
    getProject: (id) =>
        apiFetch(`/api/analytics/projects/${id}`),
    
    getWorkspace: (id) =>
        apiFetch(`/api/analytics/workspaces/${id}`)
};

// Users API
const usersAPI = {
    getProfile: () =>
        apiFetch('/api/users/profile'),
    
    updateProfile: (name, avatar) =>
        apiFetch('/api/users/profile', {
            method: 'PUT',
            body: JSON.stringify({ name, avatar })
        }),
    
    changePassword: (currentPassword, newPassword) =>
        apiFetch('/api/users/password', {
            method: 'PUT',
            body: JSON.stringify({ 
                current_password: currentPassword, 
                new_password: newPassword 
            })
        }),
    
    search: (query) =>
        apiFetch(`/api/users/search?q=${encodeURIComponent(query)}`)
};

// Utility functions
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast px-6 py-3 rounded-lg shadow-lg ${
        type === 'success' ? 'bg-green-500' : 
        type === 'error' ? 'bg-red-500' : 
        'bg-blue-500'
    } text-white`;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function formatDate(timestamp) {
    const date = new Date(parseInt(timestamp));
    return date.toLocaleDateString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatDateTime(timestamp) {
    const date = new Date(parseInt(timestamp));
    return date.toLocaleString('id-ID', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function truncate(str, length = 50) {
    return str.length > length ? str.substring(0, length) + '...' : str;
}

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        authAPI,
        workspacesAPI,
        projectsAPI,
        tasksAPI,
        analyticsAPI,
        usersAPI,
        showToast,
        formatDate,
        formatDateTime,
        escapeHtml,
        truncate
    };
}
