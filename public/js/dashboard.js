// Dashboard JavaScript

let currentUser = null;
let dashboardData = null;
let taskChart = null;

// Initialize dashboard on load
document.addEventListener('DOMContentLoaded', async () => {
    await loadCurrentUser();
    await loadDashboardData();
    initializeEventListeners();
});

// Load current user
async function loadCurrentUser() {
    try {
        const response = await fetch('/api/auth/me');
        if (!response.ok) {
            window.location.href = '/login';
            return;
        }
        
        const data = await response.json();
        currentUser = data.user;
        
        // Update UI
        document.getElementById('userName').textContent = currentUser.name;
        document.getElementById('userInitial').textContent = currentUser.name.charAt(0).toUpperCase();
    } catch (error) {
        console.error('Error loading user:', error);
        window.location.href = '/login';
    }
}

// Load dashboard analytics
async function loadDashboardData() {
    try {
        const response = await fetch('/api/analytics/dashboard');
        if (!response.ok) throw new Error('Failed to load dashboard data');
        
        const data = await response.json();
        dashboardData = data;
        
        // Update stats cards
        document.getElementById('workspacesCount').textContent = data.summary.workspaces;
        document.getElementById('projectsCount').textContent = data.summary.projects;
        document.getElementById('tasksCount').textContent = data.summary.tasks;
        document.getElementById('completionRate').textContent = data.summary.completion_rate + '%';
        
        // Render charts
        renderTaskStatusChart(data.summary);
        
        // Render recent tasks
        renderRecentTasks(data.recent_tasks);
    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}

// Render task status chart
function renderTaskStatusChart(summary) {
    const ctx = document.getElementById('taskStatusChart');
    
    if (taskChart) {
        taskChart.destroy();
    }
    
    taskChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Todo', 'In Progress', 'Done'],
            datasets: [{
                data: [
                    summary.todo_tasks || 0,
                    summary.in_progress_tasks || 0,
                    summary.completed_tasks || 0
                ],
                backgroundColor: [
                    '#EF4444', // Red
                    '#F59E0B', // Yellow
                    '#10B981'  // Green
                ],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// Render recent tasks
function renderRecentTasks(tasks) {
    const container = document.getElementById('recentTasksList');
    
    if (!tasks || tasks.length === 0) {
        container.innerHTML = '<div class="text-center text-gray-500 py-8">No recent tasks</div>';
        return;
    }
    
    container.innerHTML = tasks.map(task => {
        const statusColors = {
            'todo': 'bg-red-100 text-red-800',
            'in_progress': 'bg-yellow-100 text-yellow-800',
            'done': 'bg-green-100 text-green-800'
        };
        
        const statusLabels = {
            'todo': 'To Do',
            'in_progress': 'In Progress',
            'done': 'Done'
        };
        
        return `
            <div class="flex items-center justify-between py-3 border-b border-gray-200 last:border-0">
                <div class="flex-1">
                    <div class="flex items-center">
                        <div class="w-3 h-3 rounded-full mr-3" style="background-color: ${task.project_color}"></div>
                        <div>
                            <p class="text-sm font-medium text-gray-900">${escapeHtml(task.title)}</p>
                            <p class="text-xs text-gray-500">${escapeHtml(task.project_name)}</p>
                        </div>
                    </div>
                </div>
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[task.status]}">
                    ${statusLabels[task.status]}
                </span>
            </div>
        `;
    }).join('');
}

// Initialize event listeners
function initializeEventListeners() {
    // User menu toggle
    document.getElementById('userMenuButton').addEventListener('click', () => {
        document.getElementById('userMenu').classList.toggle('hidden');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        const userMenu = document.getElementById('userMenu');
        const userMenuButton = document.getElementById('userMenuButton');
        
        if (!userMenuButton.contains(e.target) && !userMenu.contains(e.target)) {
            userMenu.classList.add('hidden');
        }
    });
    
    // Logout
    document.getElementById('logoutBtn').addEventListener('click', async (e) => {
        e.preventDefault();
        
        try {
            const response = await fetch('/api/auth/logout', {
                method: 'POST'
            });
            
            if (response.ok) {
                window.location.href = '/login';
            }
        } catch (error) {
            console.error('Logout error:', error);
        }
    });
    
    // Create workspace form
    document.getElementById('createWorkspaceForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        await createWorkspace();
    });
}

// Show workspace modal
function showWorkspaceModal() {
    document.getElementById('workspaceModal').classList.remove('hidden');
}

// Hide workspace modal
function hideWorkspaceModal() {
    document.getElementById('workspaceModal').classList.add('hidden');
    document.getElementById('createWorkspaceForm').reset();
}

// Create workspace
async function createWorkspace() {
    const name = document.getElementById('workspaceName').value;
    const description = document.getElementById('workspaceDescription').value;
    
    try {
        const response = await fetch('/api/workspaces', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ name, description })
        });
        
        if (response.ok) {
            hideWorkspaceModal();
            await loadDashboardData();
            showNotification('Workspace created successfully!', 'success');
        } else {
            const data = await response.json();
            showNotification(data.error || 'Failed to create workspace', 'error');
        }
    } catch (error) {
        console.error('Create workspace error:', error);
        showNotification('Connection error. Please try again.', 'error');
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg shadow-lg z-50 ${
        type === 'success' ? 'bg-green-500' : 
        type === 'error' ? 'bg-red-500' : 
        'bg-blue-500'
    } text-white`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
