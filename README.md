# NewsApp

A full-stack news application with Hacker News integration, user authentication, and article management.

## Features

- **User Authentication** - Register and login with JWT-based authentication
- **Article Management** - Create, read, update, and delete articles
- **Hacker News Integration** - Browse top and new stories from HN with real-time refresh
- **Responsive Design** - Modern UI built with React

## Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcrypt
- **CORS**: Enabled for cross-origin requests

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM v6
- **HTTP Client**: Axios

## Project Structure

```
newsApp/
├── backend/
│   ├── controllers/     # Request handlers
│   ├── middleware/      # Auth middleware
│   ├── routes/          # API routes
│   ├── server.js        # Entry point
│   ├── db.js            # Database connection
│   └── .env             # Environment variables (not committed)
└── frontend/
    └── src/
        ├── components/    # React components
        ├── App.jsx        # Main app component
        └── main.jsx       # Entry point
```

## Prerequisites

- Node.js (v16 or higher)
- PostgreSQL database
- npm or yarn

## Installation

### 1. Clone the repository
```bash
git clone https://github.com/gagankukalwork/newsApp.git
cd newsApp
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` folder:
```
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=your_db_name
JWT_SECRET=your_jwt_secret_key
PORT=5000
```

Set up the database:
```bash
psql -U your_db_user -d your_db_name -f setup-db.sql
node create-tables.js
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

## Running the Application

### Start Backend Server
```bash
cd backend
npm start
```
Server runs on `http://localhost:5000`

### Start Frontend Development Server
```bash
cd frontend
npm run dev
```
Application runs on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user

### Articles
- `GET /articles` - Get all articles (protected)
- `POST /articles` - Create new article (protected)
- `PUT /articles/:id` - Update article (protected)
- `DELETE /articles/:id` - Delete article (protected)

### Hacker News
- `GET /hn/top` - Get top stories from HN
- `GET /hn/new` - Get new stories from HN (with random offset for variety)

## HN Stories Feature

The HN integration fetches stories from the Hacker News API:
- **Cache-busting**: Each request includes a unique timestamp to prevent browser caching
- **Random Offset**: Picks 10 stories from a pool of 50 using random offset for variety
- **Fresh Data**: Backend fetches from HN API on every request (no server-side caching)
- **Fast Loading**: Limited to 10 stories for ~4-5 second load time

## Environment Variables

### Backend (.env)
| Variable | Description |
|----------|-------------|
| DB_USER | PostgreSQL username |
| DB_PASSWORD | PostgreSQL password |
| DB_HOST | Database host (default: localhost) |
| DB_PORT | Database port (default: 5432) |
| DB_DATABASE | Database name |
| JWT_SECRET | Secret key for JWT tokens |
| PORT | Server port (default: 5000) |

## Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start with nodemon

### Frontend
- `npm run dev` - Start development server (Vite)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## License

ISC

## Author

**Gagan** - [GitHub Profile](https://github.com/gagankukalwork)

## Repository

https://github.com/gagankukalwork/newsApp