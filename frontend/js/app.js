// Main Application Configuration
// For production, update this to your deployed backend URL
const API_BASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
    ? 'http://localhost:5000/api'
    : 'https://your-backend-url.onrender.com/api'; // Update this with your actual backend URL

// Utility function to show messages
function showMessage(elementId, message, type = 'success') {
    const element = document.getElementById(elementId);
    if (!element) return;

    const alertClass = type === 'success' ? 'alert-success' : 'alert-danger';
    element.innerHTML = `
        <div class="alert ${alertClass} alert-dismissible fade show" role="alert">
            <i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-circle'}-fill"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;

    // Auto-dismiss after 5 seconds
    setTimeout(() => {
        element.innerHTML = '';
    }, 5000);
}

// Utility function to format date
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Utility function to format datetime
function formatDateTime(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Initialize app on page load
document.addEventListener('DOMContentLoaded', function () {
    console.log('Emergency & Community Support System - Frontend Loaded');

    // Load NGO events when NGO tab is clicked
    document.getElementById('ngo-tab').addEventListener('click', function () {
        loadNgoEvents();
    });

    // Load admin data when admin tab is clicked
    document.getElementById('admin-tab').addEventListener('click', function () {
        loadAdminData();
    });

    // Load events for registration dropdown when registration tab is clicked
    document.getElementById('register-tab').addEventListener('click', function () {
        loadEventsForRegistration();
    });
});
