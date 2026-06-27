# DocMate Backend API

Complete Node.js + Express.js + MongoDB backend for DocMate doctor appointment booking platform.

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- CORS

## Installation & Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

The `.env` file is already created with default values:

```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/docmate
JWT_SECRET=docmate_secret_key_change_later
```

**Important:** Make sure MongoDB is installed and running on your system.

### 3. Seed Database with Doctors

```bash
npm run seed
```

This will:
- Connect to MongoDB
- Delete existing doctors
- Insert 12 fictional doctors into the database

### 4. Start the Server

**Development mode (with nodemon):**
```bash
npm run server
```

**Production mode:**
```bash
npm start
```

Server will start on `http://localhost:5000`

## API Endpoints

### Default Route
- `GET /` - API health check

### User Routes (`/api/user`)

#### Public Routes
- `POST /api/user/register` - Register new user
  - Body: `{ name, email, password }`
  - Returns: `{ success, message, token, user }`

- `POST /api/user/login` - Login user
  - Body: `{ email, password }`
  - Returns: `{ success, message, token, user }`

#### Protected Routes (Require Authorization Header)
- `GET /api/user/profile` - Get logged-in user profile
  - Headers: `Authorization: Bearer <token>`
  - Returns: `{ success, user }`

- `PUT /api/user/profile` - Update user profile
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ name, phone, address, gender, dob }`
  - Returns: `{ success, message, user }`

### Doctor Routes (`/api/doctors`)

All doctor routes are public (no authentication required)

- `GET /api/doctors` - Get all doctors
  - Returns: `{ success, doctors }`

- `GET /api/doctors/:id` - Get single doctor by ID
  - Returns: `{ success, doctor }`

- `GET /api/doctors/speciality/:speciality` - Get doctors by speciality
  - Example: `/api/doctors/speciality/General Physician`
  - Returns: `{ success, doctors }`

### Appointment Routes (`/api/appointments`)

All appointment routes are protected (require authentication)

- `POST /api/appointments/book` - Book new appointment
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ doctorId, slotDate, slotTime }`
  - Returns: `{ success, message, appointment }`

- `GET /api/appointments/my` - Get user's appointments
  - Headers: `Authorization: Bearer <token>`
  - Returns: `{ success, appointments }`

- `PATCH /api/appointments/cancel/:id` - Cancel appointment
  - Headers: `Authorization: Bearer <token>`
  - Returns: `{ success, message }`

## Database Models

### User Model
```javascript
{
  name: String (required),
  email: String (required, unique),
  password: String (required, hashed),
  phone: String (default: "0000000000"),
  address: String (default: ""),
  gender: String (default: "Not Selected"),
  dob: String (default: "Not Selected"),
  image: String (default: ""),
  timestamps: true
}
```

### Doctor Model
```javascript
{
  name: String (required),
  speciality: String (required),
  degree: String (required),
  experience: String (required),
  about: String (required),
  fee: Number (required),
  image: String (required),
  available: Boolean (default: true),
  slots_booked: Object (default: {}),
  timestamps: true
}
```

### Appointment Model
```javascript
{
  userId: ObjectId (ref: User),
  doctorId: ObjectId (ref: Doctor),
  slotDate: String (required),
  slotTime: String (required),
  userData: Object (required),
  doctorData: Object (required),
  amount: Number (required),
  date: Number (required),
  cancelled: Boolean (default: false),
  payment: Boolean (default: false),
  isCompleted: Boolean (default: false),
  timestamps: true
}
```

## Testing the API

### Using cURL

**Register a user:**
```bash
curl -X POST http://localhost:5000/api/user/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

**Get all doctors:**
```bash
curl http://localhost:5000/api/doctors
```

**Book appointment (with token):**
```bash
curl -X POST http://localhost:5000/api/appointments/book \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"doctorId":"DOCTOR_ID","slotDate":"12/25/2024","slotTime":"10:00 AM"}'
```

### Using Postman

1. Import the endpoints
2. Set `Authorization` header as `Bearer <token>` for protected routes
3. Test all CRUD operations

## Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── appointmentController.js
│   ├── doctorController.js
│   └── userController.js
├── middleware/
│   └── authMiddleware.js     # JWT authentication
├── models/
│   ├── appointmentModel.js
│   ├── doctorModel.js
│   └── userModel.js
├── routes/
│   ├── appointmentRoutes.js
│   ├── doctorRoutes.js
│   └── userRoutes.js
├── seed/
│   └── seedDoctors.js        # Database seeder
├── .env                      # Environment variables
├── .gitignore
├── package.json
├── README.md
└── server.js                 # Entry point
```

## Features Implemented

✅ User registration and authentication
✅ JWT-based authorization
✅ Password hashing with bcryptjs
✅ Doctor listing and filtering
✅ Appointment booking system
✅ Slot management (prevent double booking)
✅ Appointment cancellation
✅ User profile management
✅ Clean error handling
✅ CORS enabled

## Notes

- Make sure MongoDB is installed and running before starting the server
- The default MongoDB URI is `mongodb://127.0.0.1:27017/docmate`
- JWT tokens expire in 30 days
- All passwords are hashed before storing in database
- Doctor slots are managed to prevent double booking

## Future Enhancements

- Admin panel for doctor management
- Payment integration
- Image upload with Cloudinary
- Email notifications
- Appointment reminders
- Doctor availability calendar
- Reviews and ratings

## License

ISC
