// Blood Donation Module

// Donor Registration Form
document.getElementById('donorForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const donorData = {
        name: document.getElementById('donorName').value.trim(),
        blood_group: document.getElementById('donorBloodGroup').value,
        phone: document.getElementById('donorPhone').value.trim(),
        area: document.getElementById('donorArea').value.trim(),
        city: document.getElementById('donorCity').value.trim(),
        pincode: document.getElementById('donorPincode').value.trim(),
        last_donation_date: document.getElementById('donorLastDonation').value || null
    };

    try {
        const response = await fetch(`${API_BASE_URL}/donors`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(donorData)
        });

        const result = await response.json();

        if (result.success) {
            showMessage('donorMessage', result.message, 'success');
            document.getElementById('donorForm').reset();
        } else {
            showMessage('donorMessage', result.message, 'error');
        }
    } catch (error) {
        console.error('Error registering donor:', error);
        showMessage('donorMessage', 'Failed to register donor. Please check if the server is running.', 'error');
    }
});

// Blood Request Form
document.getElementById('bloodRequestForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const requestData = {
        blood_group: document.getElementById('requestBloodGroup').value,
        city: document.getElementById('requestCity').value.trim(),
        pincode: document.getElementById('requestPincode').value.trim(),
        urgency: document.getElementById('requestUrgency').value
    };

    try {
        const response = await fetch(`${API_BASE_URL}/blood-requests`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestData)
        });

        const result = await response.json();

        if (result.success) {
            const donorCount = result.data.eligibleDonors || 0;
            let message = `Blood request submitted successfully! `;

            if (donorCount > 0) {
                message += `Found ${donorCount} eligible donor(s). SMS notifications sent.`;
            } else {
                message += `No eligible donors found in your area. Request has been logged.`;
            }

            showMessage('requestMessage', message, 'success');
            document.getElementById('bloodRequestForm').reset();

            // Log donor details to console
            if (result.data.donors && result.data.donors.length > 0) {
                console.log('Eligible Donors:', result.data.donors);
                console.log('SMS Notifications:', result.data.notifications);
            }
        } else {
            showMessage('requestMessage', result.message, 'error');
        }
    } catch (error) {
        console.error('Error creating blood request:', error);
        showMessage('requestMessage', 'Failed to submit blood request. Please check if the server is running.', 'error');
    }
});
