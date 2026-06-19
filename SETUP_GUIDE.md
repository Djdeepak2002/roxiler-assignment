# SETUP GUIDE

This guide provides step-by-step instructions to set up and run the Store Rating System application.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MySQL Server (v5.7 or higher)
- Git (optional)

## Step 1: Database Setup

1. Open MySQL command line or MySQL Workbench
2. Create the database:

```sql
CREATE DATABASE roxiler_db;
```

3. The tables will be automatically created when you start the backend server.

## Step 2: Backend Setup

1. Open terminal and navigate to the backend directory:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:
   - Rename `.env` file or create a new one
   - Update the following variables:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=roxiler_db
JWT_SECRET=your_secure_random_key_here
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development
```

4. Start the backend server:

```bash
# For development with auto-reload
npm run dev

# Or for production
npm start
```

You should see: "Server is running on port 5000"

## Step 3: Frontend Setup

1. Open a new terminal and navigate to the frontend directory:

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

The React application will automatically open on `http://localhost:3000`

## Step 4: Test the Application

### Admin User

1. First, create an admin user directly in the database:

```sql
-- Hash password "Admin@123" using bcryptjs (use backend to generate)
-- Or test with the register page first, then update role
INSERT INTO users (name, email, password, address, role)
VALUES ('System Administrator', 'admin@example.com', 'hashed_password', 'Admin Address', 'admin');
```

2. Or login with test credentials if you created any

### Create Test Users

1. Go to http://localhost:3000/register
2. Register as a Normal User:
   - Name: "Test Normal User Account" (20+ chars)
   - Email: user@example.com
   - Address: "123 Test Street, City"
   - Password: "TestPass@123"

3. Create a Store through Admin Dashboard:
   - Name: "Test Store"
   - Email: store@example.com
   - Address: "456 Store Avenue"

4. Submit a rating as a Normal User

## Troubleshooting

### Database Connection Error

- Ensure MySQL is running
- Check DB_HOST, DB_USER, DB_PASSWORD in .env
- Verify database name is correct
- Check MySQL port (default: 3306)

### Port Already in Use

- Backend: Change PORT in .env
- Frontend: Set PORT environment variable: `PORT=3001 npm start`

### Dependency Issues

- Delete node_modules folder: `rm -rf node_modules`
- Clear npm cache: `npm cache clean --force`
- Reinstall: `npm install`

### CORS Issues

- Ensure backend is running on http://localhost:5000
- Check proxy setting in frontend package.json
- Verify CORS middleware is enabled in backend

### Password Validation Issues

- Password must be 8-16 characters
- Must have at least one uppercase letter
- Must have at least one special character (!@#$%^&\* etc.)

## Key Features to Test

### Admin Features

- ✓ View dashboard statistics
- ✓ Add stores
- ✓ Add users (admin and normal)
- ✓ View stores with ratings
- ✓ View users with roles
- ✓ Search and filter users
- ✓ Sort by name, email, role

### Normal User Features

- ✓ Register new account
- ✓ Login
- ✓ View all stores
- ✓ Search stores
- ✓ Submit ratings (1-5)
- ✓ Modify ratings
- ✓ Change password

### Store Owner Features

- ✓ View store dashboard
- ✓ See average rating
- ✓ View users who rated
- ✓ Change password

## Default API Base URL

http://localhost:5000/api

## File Structure

- Backend handles all business logic and database operations
- Frontend communicates via REST API
- JWT tokens stored in localStorage
- All API calls include Authorization header

## Next Steps

1. Customize the application for production
2. Set up HTTPS
3. Configure environment variables for production
4. Deploy backend to server
5. Deploy frontend to CDN or hosting service
6. Set up backup and monitoring

## Support

For issues or questions, refer to the README.md file or check the API documentation in the backend/routes folder.
