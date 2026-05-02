export function formatDate(timestamp) {
  const date = new Date(parseInt(timestamp));
  return date.toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

export function formatDateTime(timestamp) {
  const date = new Date(parseInt(timestamp));
  return date.toLocaleString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function truncate(str, length = 50) {
  return str.length > length ? str.substring(0, length) + '...' : str;
}

export function getStatusColor(status) {
  const colors = {
    'todo': 'bg-red-100 text-red-800',
    'in_progress': 'bg-yellow-100 text-yellow-800',
    'done': 'bg-green-100 text-green-800'
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
}

export function getStatusLabel(status) {
  const labels = {
    'todo': 'To Do',
    'in_progress': 'In Progress',
    'done': 'Done'
  };
  return labels[status] || status;
}

export function getPriorityColor(priority) {
  const colors = {
    'high': 'bg-red-100 text-red-800',
    'medium': 'bg-yellow-100 text-yellow-800',
    'low': 'bg-blue-100 text-blue-800'
  };
  return colors[priority] || 'bg-gray-100 text-gray-800';
}

export function getUserInitial(name) {
  return name ? name.charAt(0).toUpperCase() : '?';
}
