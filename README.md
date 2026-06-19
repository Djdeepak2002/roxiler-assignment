# Store Rating System

A full-stack web application for rating stores with role-based access control (RBAC). Users can submit ratings for stores, administrators can manage stores and users, and store owners can view ratings for their stores.

## Features

### System Administrator

- Dashboard with total users, stores, and ratings
- Add new stores, normal users, and admin users
- View and filter stores with ratings
- View and filter users with role-based details
- Sorting capabilities on all listings

### Normal User

- User registration and login
- View all registered stores
- Search stores by name and address
- Submit and modify store ratings (1-5)
- View personal ratings

### Store Owner

- Login to the platform
- View store information
- See average rating for their store
- View list of users who rated their store

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: React.js
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Authorization**: Role-Based Access Control (RBAC)

## Project Structure

```
roxiler-assignment/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── adminController.js
│   │   ├── userController.js
│   │   └── storeOwnerController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── adminRoutes.js
│   │   ├── userRoutes.js
│   │   └── storeOwnerRoutes.js
│   ├── utils/
│   │   └── validators.js
│   ├── app.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.js
    │   │   └── Navbar.css
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── ChangePassword.js
    │   │   ├── Home.js
    │   │   ├── AdminDashboard.js
    │   │   ├── AdminStores.js
    │   │   ├── AdminUsers.js
    │   │   ├── UserStores.js
    │   │   └── StoreOwnerDashboard.js
    │   ├── services/
    │   │   └── api.js
    │   ├── utils/
    │   │   ├── validators.js
    │   │   └── ProtectedRoute.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── package.json
    └── .gitignore
```

## Installation & Setup

### Backend Setup

1. Navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Configure your database connection in `.env`:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=roxiler_db
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

4. Create MySQL database:

```sql
CREATE DATABASE roxiler_db;
```

5. Start the backend server:

```bash
npm start
# or for development with auto-reload
npm run dev
```

The server will run on `http://localhost:5000`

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
npm start
```

The application will open on `http://localhost:3000`

## Form Validations

- **Name**: 20-60 characters (required)
- **Email**: Valid email format (required)
- **Address**: Max 400 characters (required)
- **Password**: 8-16 characters, at least one uppercase letter and one special character (required)

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `PUT /api/auth/change-password` - Change password (protected)

### Admin

- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/stores` - Get all stores with filtering and sorting
- `POST /api/admin/stores` - Add new store
- `GET /api/admin/users` - Get all users with filtering and sorting
- `POST /api/admin/users` - Add new user
- `GET /api/admin/users/:userId` - Get user details

### Normal User

- `GET /api/user/stores` - Get all stores with user's ratings
- `POST /api/user/ratings` - Submit/update rating
- `GET /api/user/ratings` - Get user's submitted ratings

### Store Owner

- `GET /api/store-owner/dashboard` - Get store dashboard with ratings

## Database Schema

### Users Table

- id (INT, PK, AUTO_INCREMENT)
- name (VARCHAR 60)
- email (VARCHAR 255, UNIQUE)
- password (VARCHAR 255)
- address (VARCHAR 400)
- role (ENUM: admin, normal_user, store_owner)
- store_id (INT, FK)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### Stores Table

- id (INT, PK, AUTO_INCREMENT)
- name (VARCHAR 100)
- email (VARCHAR 255, UNIQUE)
- address (VARCHAR 400)
- owner_id (INT, FK)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### Ratings Table

- id (INT, PK, AUTO_INCREMENT)
- user_id (INT, FK)
- store_id (INT, FK)
- rating (INT, 1-5)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

## Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- RBAC for feature access
- Input validation on all forms
- Protected API endpoints
- CORS enabled

## Usage Examples

### Admin Operations

1. Login with admin credentials
2. Navigate to Dashboard to view statistics
3. Go to Stores to add new stores and view ratings
4. Go to Users to add new users and manage them
5. Use filters and sorting for better management

### Normal User Operations

1. Register a new account
2. Login with credentials
3. Browse stores on the Stores page
4. Search for stores by name or address
5. Submit or modify ratings for stores
6. View personal ratings history

### Store Owner Operations

1. Login with store owner credentials
2. Access dashboard to see store information
3. View average rating and total ratings received
4. See list of users who rated the store

## Notes

- All tables support sorting (ascending/descending) for key fields
- Best practices followed for both frontend and backend development
- Database schema adheres to normalization principles
- Error handling implemented throughout the application
- Responsive design for mobile and desktop

## Future Enhancements

- Email notifications for ratings
- Advanced analytics for store owners
- Batch user import for admins
- Payment integration
- Review comments along with ratings
- Social sharing features

---

**Developed as a Full Stack Intern Coding Challenge**
