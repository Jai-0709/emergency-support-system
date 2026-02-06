# All-in-One Emergency & Community Support System

A complete, fully working full-stack web application for emergency and community support with blood donation matching, emergency services locator, NGO events, event registration, and admin panel.

## 🌟 Features

### 🩸 Blood Donation & Request
- **Donor Registration**: Register as a blood donor with personal details and location
- **Blood Request**: Request blood with automatic donor matching
- **Smart Matching**: Finds eligible donors based on blood group, location, and 90-day donation gap
- **SMS Notifications**: Automatically notifies eligible donors (mock implementation, Twilio-ready)

### 🚑 Emergency Services Locator
- Search for hospitals, police stations, fire stations, and ambulance services
- Filter by service type and location (city/pincode)
- One-click call functionality
- Pre-populated with sample emergency services data

### 🤝 NGO News & Events
- Display NGO events as beautiful cards
- Pre-loaded with 4 default events for demo
- Shows event title, description, date, and location

### 📝 Event Registration
- Register for NGO events
- Duplicate registration prevention
- Dropdown populated with available events

### 🛠️ Admin Panel
- Dashboard with statistics (total donors, requests, registrations, pending requests)
- View all blood donors
- View all blood requests
- View all event registrations
- Real-time data from database

## 🧰 Tech Stack

**Frontend:**
- HTML5
- CSS3 (with modern gradients and animations)
- JavaScript (Vanilla)
- Bootstrap 5.3.2
- Bootstrap Icons

**Backend:**
- Node.js
- Express.js
- MySQL (with mysql2 driver)
- CORS enabled

**Database:**
- MySQL

## 📋 Prerequisites

Before running this application, make sure you have:

1. **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
2. **MySQL** (v5.7 or higher) - [Download](https://dev.mysql.com/downloads/mysql/)
3. A web browser (Chrome, Firefox, Edge, etc.)

## 🚀 Installation & Setup

### Step 1: Database Setup

1. Start your MySQL server

2. Open MySQL command line or MySQL Workbench

3. Run the database schema:
```bash
mysql -u root -p
```

4. Inside MySQL, execute:
```sql
SOURCE /path/to/emergency-support-system/database/schema.sql
```

Or manually:
```sql
CREATE DATABASE emergency_support;
USE emergency_support;
-- Then copy and paste the contents of schema.sql
```

This will:
- Create the database and all tables
- Insert 4 default NGO events
- Insert sample emergency services data

### Step 2: Backend Setup

1. Navigate to the backend directory:
```bash
cd emergency-support-system/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment configuration:
```bash
copy .env.example .env
```

4. Edit `.env` file with your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=emergency_support
DB_PORT=3306
PORT=5000
```

5. Start the backend server:
```bash
npm start
```

You should see:
```
✅ Database connected successfully
🚀 All-in-One Emergency & Community Support System
✅ Server running on port 5000
📡 API URL: http://localhost:5000
```

### Step 3: Frontend Setup

1. Navigate to the frontend directory:
```bash
cd emergency-support-system/frontend
```

2. Open `index.html` in your web browser:
   - **Option 1**: Double-click `index.html`
   - **Option 2**: Right-click → Open with → Your Browser
   - **Option 3**: Use a local server (recommended):
     ```bash
     # If you have Python installed
     python -m http.server 8080
     # Then open http://localhost:8080
     ```

## 📡 API Endpoints

### Blood Donation
- `POST /api/donors` - Register a new donor
- `GET /api/donors` - Get all donors
- `GET /api/donors/eligibility/:phone` - Check donor eligibility

### Blood Requests
- `POST /api/blood-requests` - Create blood request (triggers donor matching & SMS)
- `GET /api/blood-requests` - Get all blood requests
- `PATCH /api/blood-requests/:id/status` - Update request status

### Emergency Services
- `GET /api/emergency-services` - Get all services
- `GET /api/emergency-services?type=hospitals&city=Mumbai` - Filter services
- `GET /api/emergency-services/type/:type` - Get services by type

### NGO Events
- `GET /api/ngo-events` - Get all events
- `GET /api/ngo-events/:id` - Get event by ID
- `POST /api/ngo-events` - Create new event
- `POST /api/ngo-events/register` - Register for event

### Admin
- `GET /api/admin/donors` - Get all donors
- `GET /api/admin/blood-requests` - Get all blood requests
- `GET /api/admin/event-registrations` - Get all event registrations
- `GET /api/admin/stats` - Get dashboard statistics

## 🧪 Testing the Application

### Test Blood Donation Flow:
1. Go to "Blood Donation" tab
2. Fill donor registration form (use a unique phone number)
3. Submit → Should see success message
4. Fill blood request form with same city/blood group
5. Submit → Should see "Found X eligible donor(s)" message
6. Check browser console for SMS notification logs

### Test Emergency Services:
1. Go to "Emergency Services" tab
2. Select service type (e.g., "Hospitals")
3. Enter city (e.g., "Mumbai")
4. Click "Search Services" → Should display list of hospitals
5. Click "Call Now" button to test phone functionality

### Test NGO Events:
1. Go to "NGO News & Events" tab
2. Should automatically display 4 default events as cards

### Test Event Registration:
1. Go to "Event Registration" tab
2. Fill name and phone
3. Select an event from dropdown
4. Submit → Should see success message
5. Try registering again with same phone → Should see duplicate error

### Test Admin Panel:
1. Go to "Admin Panel" tab
2. Should see statistics cards with counts
3. Click through tabs to view:
   - Blood Donors table
   - Blood Requests table
   - Event Registrations table

## 📱 SMS Configuration (Optional)

The application includes a mock SMS service. To enable real SMS notifications:

1. Sign up for [Twilio](https://www.twilio.com/)
2. Get your Account SID, Auth Token, and Phone Number
3. Add to `.env`:
```env
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone
```
4. Uncomment the Twilio code in `backend/utils/smsService.js`
5. Install Twilio SDK:
```bash
npm install twilio
```

## 📁 Project Structure

```
emergency-support-system/
├── backend/
│   ├── config/
│   │   └── db.js                    # Database configuration
│   ├── models/
│   │   ├── donor.js                 # Donor model
│   │   ├── bloodRequest.js          # Blood request model
│   │   ├── emergencyService.js      # Emergency service model
│   │   ├── ngoEvent.js              # NGO event model
│   │   └── eventRegistration.js    # Event registration model
│   ├── controllers/
│   │   ├── donorController.js       # Donor business logic
│   │   ├── bloodRequestController.js # Blood request logic
│   │   ├── emergencyServiceController.js
│   │   ├── ngoEventController.js
│   │   └── adminController.js       # Admin panel logic
│   ├── routes/
│   │   ├── donors.js                # Donor routes
│   │   ├── bloodRequests.js         # Blood request routes
│   │   ├── emergencyServices.js     # Emergency service routes
│   │   ├── ngoEvents.js             # NGO event routes
│   │   └── admin.js                 # Admin routes
│   ├── utils/
│   │   └── smsService.js            # SMS utility (Twilio-ready)
│   ├── server.js                    # Express server
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── index.html                   # Main HTML file
│   ├── css/
│   │   └── styles.css               # Custom styles
│   └── js/
│       ├── app.js                   # Main app logic
│       ├── bloodDonation.js         # Blood donation module
│       ├── emergencyServices.js     # Emergency services module
│       ├── ngoEvents.js             # NGO events module
│       ├── eventRegistration.js    # Event registration module
│       └── admin.js                 # Admin panel module
├── database/
│   └── schema.sql                   # Database schema
└── README.md
```

## 🐛 Troubleshooting

### Backend won't start:
- Check if MySQL is running
- Verify database credentials in `.env`
- Make sure port 5000 is not in use

### Frontend can't connect to backend:
- Ensure backend server is running on port 5000
- Check browser console for CORS errors
- Verify API_BASE_URL in `frontend/js/app.js`

### Database errors:
- Make sure you ran `schema.sql` to create tables
- Check if database `emergency_support` exists
- Verify MySQL user has proper permissions

### No data showing in admin panel:
- Make sure you've added some test data first
- Check browser console for API errors
- Verify backend is running

## 🎯 Use Cases

This application is perfect for:
- **Final Year Projects**: Complete full-stack demonstration
- **Hackathons**: Social impact project
- **Portfolio**: Showcase full-stack skills
- **Learning**: Understanding CRUD operations, API integration, database design
- **Community Service**: Actual deployment for local communities

## 📝 License

MIT License - Feel free to use this project for educational purposes.

## 👨‍💻 Author

Built as a complete full-stack demonstration project.

## 🙏 Acknowledgments

- Bootstrap for UI components
- Bootstrap Icons for icons
- Express.js for backend framework
- MySQL for database

---

**Note**: This is a prototype-ready application. For production deployment, add:
- User authentication
- Input sanitization
- Rate limiting
- HTTPS
- Environment-specific configurations
- Comprehensive error handling
- Logging system
- Automated tests
