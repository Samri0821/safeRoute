# SafeRoute Emergency System

A full-stack web application designed to protect women during travel by providing safe route suggestions, real-time tracking, and an emergency SOS alert system with a police monitoring dashboard.

## Tech Stack

- **Frontend**: React.js + Tailwind CSS + Vite
- **Backend**: Node.js + Express.js
- **Database**: MongoDB (Mongoose)
- **Authentication**: JWT-based with role-based access control

## User Roles

1. **Normal User** (Women travelers) - Access to route planning, tracking, and SOS
2. **Admin** - Full system access
3. **Police Officer** - Access to emergency alerts dashboard

## Features

### Frontend Pages
- **Home Page** - Input start/destination locations, find safe routes
- **Map Page** - Display multiple routes (Shortest, Fastest, Safest) with safety scores
- **Tracking Page** - Live user location tracking with route progress visualization
- **SOS Page** - Large emergency button to trigger alerts
- **Authentication** - Login/Register with role-based redirect
- **Police Dashboard** - View live SOS alerts, map with user locations, mark alerts as responded

### Backend APIs

#### Auth Routes
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

#### Routes
- `POST /api/routes/generate` - Generate safe routes with safety scores

#### Tracking
- `POST /api/location/update` - Update user live location

#### SOS
- `POST /api/sos/trigger` - Trigger emergency alert

#### Police
- `GET /api/police/alerts` - Get all SOS alerts (police/admin only)
- `PUT /api/police/alert/:id` - Mark alert as responded (police/admin only)

## Safety Score Algorithm

```
Safety Score = w1*C + w2*L + w3*D + w4*T

Where:
- C = Crime rate factor (simulated)
- L = Lighting factor (simulated)
- D = Distance density factor (simulated)
- T = Time-based factor (simulated)

Weights:
- w1 = 0.35 (crime)
- w2 = 0.25 (lighting)
- w3 = 0.20 (distance)
- w4 = 0.20 (time)
```

Color coding:
- **Green** (≥70): Safe
- **Yellow** (40-69): Moderate
- **Red** (<40): Risky

## Project Structure

```
safeRoute/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Business logic
│   │   ├── middleware/       # Auth & role middleware
│   │   ├── models/           # MongoDB schemas
│   │   ├── routes/           # API routes
│   │   ├── app.js            # Express app setup
│   │   ├── db.js             # Database connection
│   │   └── server.js         # Server entry point
│   ├── .env.example          # Backend environment template
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API integration
│   │   ├── context/          # React context
│   │   ├── App.jsx           # Main app component
│   │   └── main.jsx          # Entry point
│   ├── index.html
│   ├── .env.example          # Frontend environment template
│   └── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)

### Backend Setup

1. Navigate to the backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file with your values:
```env
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
MONGODB_URI=mongodb://127.0.0.1:27017/saferoute
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

4. Update the `.env` file:
```env
VITE_API_BASE_URL=http://localhost:5000
```

5. Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

1. **Register** a new account (choose role: user, police, or admin)
2. **Login** with your credentials
3. **Home Page** - Enter start and destination to find safe routes
4. **Map Page** - View route options with safety scores
5. **Tracking Page** - See your live location and route progress
6. **SOS Page** - Trigger emergency alerts if needed
7. **Police Dashboard** - Police officers can view and respond to SOS alerts

## Security Features

- JWT-based authentication
- Role-based access control
- Input validation with Zod
- Password hashing with bcrypt
- Protected API routes

## Notes

- Google Maps integration is currently a placeholder. Add your API key in `VITE_GOOGLE_MAPS_KEY` to enable real map rendering.
- The safety score algorithm uses simulated data for demonstration purposes.
- Emergency contact notifications are mocked in the frontend (shown as toast notifications).

## License

MIT
