// Emergency Services Module

// Search Services Button
document.getElementById('searchServicesBtn').addEventListener('click', async function () {
    const type = document.getElementById('serviceType').value;
    const city = document.getElementById('serviceCity').value.trim();

    try {
        let url = `${API_BASE_URL}/emergency-services?`;
        const params = [];

        if (type) params.push(`type=${type}`);
        if (city) params.push(`city=${encodeURIComponent(city)}`);

        url += params.join('&');

        const response = await fetch(url);
        const result = await response.json();

        if (result.success) {
            displayServices(result.data);
        } else {
            document.getElementById('servicesResults').innerHTML = `
                <div class="alert alert-warning">
                    <i class="bi bi-exclamation-triangle-fill"></i> ${result.message}
                </div>
            `;
        }
    } catch (error) {
        console.error('Error fetching emergency services:', error);
        document.getElementById('servicesResults').innerHTML = `
            <div class="alert alert-danger">
                <i class="bi bi-x-circle-fill"></i> Failed to load emergency services. Please check if the server is running.
            </div>
        `;
    }
});

// Display Services
function displayServices(services) {
    const container = document.getElementById('servicesResults');

    if (services.length === 0) {
        container.innerHTML = `
            <div class="alert alert-info">
                <i class="bi bi-info-circle-fill"></i> No emergency services found matching your criteria.
            </div>
        `;
        return;
    }

    let html = '<div class="row">';

    services.forEach(service => {
        const icon = getServiceIcon(service.type);
        html += `
            <div class="col-12 mb-3">
                <div class="service-item">
                    <div class="d-flex justify-content-between align-items-start">
                        <div class="flex-grow-1">
                            <h6>
                                <i class="bi bi-${icon}"></i> ${service.name}
                            </h6>
                            <p><i class="bi bi-geo-alt-fill"></i> ${service.address}</p>
                            <p><i class="bi bi-pin-map-fill"></i> ${service.city}, ${service.pincode}</p>
                            <p><i class="bi bi-telephone-fill"></i> ${service.phone}</p>
                        </div>
                        <div>
                            <a href="tel:${service.phone}" class="btn btn-call">
                                <i class="bi bi-telephone-fill"></i> Call Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    html += '</div>';
    container.innerHTML = html;
}

// Get icon based on service type
function getServiceIcon(type) {
    const icons = {
        'hospitals': 'hospital-fill',
        'police': 'shield-fill-check',
        'fire': 'fire',
        'ambulance': 'truck-front-fill'
    };
    return icons[type] || 'building';
}
