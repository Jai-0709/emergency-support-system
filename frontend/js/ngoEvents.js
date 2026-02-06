// NGO Events Module

// Load NGO Events
async function loadNgoEvents() {
    try {
        const response = await fetch(`${API_BASE_URL}/ngo-events`);
        const result = await response.json();

        if (result.success) {
            displayNgoEvents(result.data);
        } else {
            document.getElementById('ngoEventsContainer').innerHTML = `
                <div class="col-12">
                    <div class="alert alert-warning">
                        <i class="bi bi-exclamation-triangle-fill"></i> ${result.message}
                    </div>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading NGO events:', error);
        document.getElementById('ngoEventsContainer').innerHTML = `
            <div class="col-12">
                <div class="alert alert-danger">
                    <i class="bi bi-x-circle-fill"></i> Failed to load NGO events. Please check if the server is running.
                </div>
            </div>
        `;
    }
}

// Display NGO Events as Cards
function displayNgoEvents(events) {
    const container = document.getElementById('ngoEventsContainer');

    if (events.length === 0) {
        container.innerHTML = `
            <div class="col-12">
                <div class="alert alert-info">
                    <i class="bi bi-info-circle-fill"></i> No events available at the moment.
                </div>
            </div>
        `;
        return;
    }

    let html = '';

    events.forEach(event => {
        html += `
            <div class="col-md-6 col-lg-4 mb-4">
                <div class="event-card">
                    <h5><i class="bi bi-calendar-event"></i> ${event.title}</h5>
                    <p class="text-muted">${event.description}</p>
                    <div class="mt-3">
                        <p class="mb-2">
                            <i class="bi bi-calendar3"></i> 
                            <strong>Date:</strong> ${formatDate(event.date)}
                        </p>
                        <p class="mb-0">
                            <i class="bi bi-geo-alt-fill"></i> 
                            <strong>Location:</strong> ${event.location}
                        </p>
                    </div>
                    <div class="mt-3">
                        <span class="badge bg-success">
                            <i class="bi bi-check-circle"></i> Open for Registration
                        </span>
                    </div>
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}
