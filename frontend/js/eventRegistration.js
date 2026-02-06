// Event Registration Module

// Load Events for Registration Dropdown
async function loadEventsForRegistration() {
    try {
        const response = await fetch(`${API_BASE_URL}/ngo-events`);
        const result = await response.json();

        if (result.success) {
            populateEventDropdown(result.data);
        }
    } catch (error) {
        console.error('Error loading events for registration:', error);
    }
}

// Populate Event Dropdown
function populateEventDropdown(events) {
    const select = document.getElementById('regEvent');

    // Clear existing options except the first one
    select.innerHTML = '<option value="">Choose an event...</option>';

    events.forEach(event => {
        const option = document.createElement('option');
        option.value = event.id;
        option.textContent = `${event.title} - ${formatDate(event.date)}`;
        select.appendChild(option);
    });
}

// Event Registration Form
document.getElementById('eventRegistrationForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const registrationData = {
        name: document.getElementById('regName').value.trim(),
        phone: document.getElementById('regPhone').value.trim(),
        event_id: parseInt(document.getElementById('regEvent').value)
    };

    try {
        const response = await fetch(`${API_BASE_URL}/ngo-events/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(registrationData)
        });

        const result = await response.json();

        if (result.success) {
            showMessage('registrationMessage', result.message, 'success');
            document.getElementById('eventRegistrationForm').reset();
        } else {
            showMessage('registrationMessage', result.message, 'error');
        }
    } catch (error) {
        console.error('Error registering for event:', error);
        showMessage('registrationMessage', 'Failed to register for event. Please check if the server is running.', 'error');
    }
});
