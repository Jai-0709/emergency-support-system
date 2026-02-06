// Admin Panel Module

// Load Admin Data
async function loadAdminData() {
    await Promise.all([
        loadAdminStats(),
        loadDonorsTable(),
        loadBloodRequestsTable(),
        loadEventRegistrationsTable()
    ]);
}

// Load Admin Statistics
async function loadAdminStats() {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/stats`);
        const result = await response.json();

        if (result.success) {
            const stats = result.data;
            document.getElementById('statDonors').textContent = stats.totalDonors || 0;
            document.getElementById('statRequests').textContent = stats.totalBloodRequests || 0;
            document.getElementById('statRegistrations').textContent = stats.totalEventRegistrations || 0;
            document.getElementById('statPending').textContent = stats.pendingRequests || 0;
        }
    } catch (error) {
        console.error('Error loading admin stats:', error);
    }
}

// Load Donors Table
async function loadDonorsTable() {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/donors`);
        const result = await response.json();

        if (result.success) {
            displayDonorsTable(result.data);
        }
    } catch (error) {
        console.error('Error loading donors table:', error);
        document.getElementById('donorsTableBody').innerHTML = `
            <tr><td colspan="5" class="text-center text-danger">Failed to load donors data</td></tr>
        `;
    }
}

// Display Donors Table
function displayDonorsTable(donors) {
    const tbody = document.getElementById('donorsTableBody');

    if (donors.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">No donors registered yet</td></tr>';
        return;
    }

    let html = '';
    donors.forEach(donor => {
        html += `
            <tr>
                <td>${donor.name}</td>
                <td><span class="badge bg-danger">${donor.blood_group}</span></td>
                <td>${donor.phone}</td>
                <td>${donor.city}, ${donor.pincode}</td>
                <td>${formatDate(donor.last_donation_date)}</td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

// Load Blood Requests Table
async function loadBloodRequestsTable() {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/blood-requests`);
        const result = await response.json();

        if (result.success) {
            displayBloodRequestsTable(result.data);
        }
    } catch (error) {
        console.error('Error loading blood requests table:', error);
        document.getElementById('requestsTableBody').innerHTML = `
            <tr><td colspan="5" class="text-center text-danger">Failed to load blood requests data</td></tr>
        `;
    }
}

// Display Blood Requests Table
function displayBloodRequestsTable(requests) {
    const tbody = document.getElementById('requestsTableBody');

    if (requests.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">No blood requests yet</td></tr>';
        return;
    }

    let html = '';
    requests.forEach(request => {
        html += `
            <tr>
                <td><span class="badge bg-danger">${request.blood_group}</span></td>
                <td>${request.city}, ${request.pincode}</td>
                <td><span class="badge badge-urgency-${request.urgency}">${request.urgency.toUpperCase()}</span></td>
                <td><span class="badge badge-status-${request.status}">${request.status.toUpperCase()}</span></td>
                <td>${formatDateTime(request.created_at)}</td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}

// Load Event Registrations Table
async function loadEventRegistrationsTable() {
    try {
        const response = await fetch(`${API_BASE_URL}/admin/event-registrations`);
        const result = await response.json();

        if (result.success) {
            displayEventRegistrationsTable(result.data);
        }
    } catch (error) {
        console.error('Error loading event registrations table:', error);
        document.getElementById('registrationsTableBody').innerHTML = `
            <tr><td colspan="5" class="text-center text-danger">Failed to load event registrations data</td></tr>
        `;
    }
}

// Display Event Registrations Table
function displayEventRegistrationsTable(registrations) {
    const tbody = document.getElementById('registrationsTableBody');

    if (registrations.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">No event registrations yet</td></tr>';
        return;
    }

    let html = '';
    registrations.forEach(reg => {
        html += `
            <tr>
                <td>${reg.name}</td>
                <td>${reg.phone}</td>
                <td>${reg.event_title}</td>
                <td>${formatDate(reg.event_date)}</td>
                <td>${formatDateTime(reg.created_at)}</td>
            </tr>
        `;
    });

    tbody.innerHTML = html;
}
