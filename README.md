# PropSpace - Property Listing Application

A full-stack real-time web application for listing, viewing, updating, and deleting properties for rent or sale.

## Tech Stack

### Backend
- Node.js with Express
- MongoDB (NoSQL)
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router DOM
- TailwindCSS
- Lucide React (icons)
- Axios for API calls

## Project Structure

```
PropSpace/
├── backend/
│   ├── config/
│   │   └── database.js          # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   └── propertyController.js # Property CRUD logic
│   ├── middleware/
│   │   ├── auth.js              # JWT verification
│   │   ├── errorHandler.js      # Error handling
│   │   └── validator.js         # Request validation
│   ├── models/
│   │   ├── User.js              # User schema
│   │   └── Property.js          # Property schema
│   ├── repository/
│   │   ├── userRepository.js    # User data access
│   │   └── propertyRepository.js # Property data access
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   └── properties.js        # Property routes
│   ├── .env                     # Environment variables
│   ├── package.json
│   └── server.js                # Main server file
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── PropertyCard.jsx
    │   │   ├── FilterSidebar.jsx
    │   │   ├── InputField.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx  # Authentication context
    │   ├── lib/
    │   │   └── utils.js         # Utility functions
    │   ├── pages/
    │   │   ├── Home.jsx          # Public property feed
    │   │   ├── Login.jsx         # Login page
    │   │   ├── Register.jsx      # Registration page
    │   │   ├── Dashboard.jsx     # User's listings
    │   │   ├── Profile.jsx       # Profile management
    │   │   ├── PropertyDetails.jsx # Property details
    │   │   ├── CreateProperty.jsx # Create new listing
    │   │   └── EditProperty.jsx   # Edit existing listing
    │   ├── services/
    │   │   ├── api.js            # Axios instance with interceptors
    │   │   ├── authService.js    # Auth API calls
    │   │   └── propertyService.js # Property API calls
    │   ├── App.jsx               # Main app with routing
    │   ├── main.jsx              # Entry point
    │   └── index.css             # Global styles
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── vite.config.js
    └── postcss.config.js
```

## Features

### User Authentication
- User registration with email, username, and password
- Secure login with JWT tokens
- Password hashing with bcrypt
- Protected routes for authenticated users

### Account Management
- Update profile information (name, phone, avatar)
- Change password with verification

### Property Listings
- Create property listings with images
- View all properties (public feed)
- Search and filter by city, price range, and property type
- View property details
- Update own listings
- Delete own listings
- Private dashboard to manage personal listings

## Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (running locally or MongoDB Atlas connection string)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables in `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/propspace
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Properties
- `GET /api/properties` - Get all properties (with filters)
- `GET /api/properties/:id` - Get single property
- `GET /api/properties/my/listings` - Get user's properties (protected)
- `POST /api/properties` - Create property (protected)
- `PUT /api/properties/:id` - Update property (protected)
- `DELETE /api/properties/:id` - Delete property (protected)

## Architecture Highlights

### Backend
- **Routes Layer**: Clean endpoint handling
- **Controller/Service Layer**: Business logic and validation
- **Repository Layer**: Direct database interaction
- **Middleware**: JWT verification, validation, error handling
- **RESTful API**: Proper HTTP methods and status codes

### Frontend
- **Component Modularity**: Reusable UI components
- **Context API**: Global authentication state
- **Route Guards**: Protected routes for authenticated users
- **HTTP Interceptors**: Automatic token injection
- **Loading States**: Visual feedback for async operations
- **Error Handling**: Graceful error display
- **Form Validation**: Client-side validation before API calls

## Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected routes with middleware
- Ownership validation for property modifications
- Input validation with express-validator
- CORS configuration
- Environment variable management

## Development

The application follows clean architecture principles with separation of concerns across layers. The backend implements a repository pattern for data access, while the frontend uses a component-based architecture with React Context for state management.
