# Quick Start Guide

Get the Store Rating System up and running in 5 minutes!

## ⚡ Quick Start

### 1. Database Setup (1 minute)

```bash
mysql -u root -p
CREATE DATABASE roxiler_db;
EXIT;
```

### 2. Backend (2 minutes)

```bash
cd backend
npm install
# Edit .env with your MySQL password
npm run dev
# Should see: "Server is running on port 5000"
```

### 3. Frontend (1 minute)

```bash
cd frontend
npm install
npm start
# Browser opens at http://localhost:3000
```

### 4. Test Login (1 minute)

- Go to http://localhost:3000/register
- Create account with:
  - Name: "Test User Account Here" (20+ chars)
  - Email: test@example.com
  - Address: "123 Test Street"
  - Password: "TestPass@123"
- Login with same credentials

✅ **Done! You're ready to use the application**

---

## 📋 Default Test Credentials

### Create Admin in MySQL:

```sql
-- First register a user via UI, then run this:
UPDATE users SET role = 'admin' WHERE email = 'your_email@example.com';
```

Or insert directly:

```sql
-- You'll need to hash the password first using the app
INSERT INTO users (name, email, password, address, role)
VALUES ('Admin User Name', 'admin@test.com', 'hashed_password_here', 'Admin Street', 'admin');
```

---

## 🎯 Key Endpoints

- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- API: http://localhost:5000/api

---

## 🔑 Features to Try

### As Normal User:

1. Go to "Stores" - see all available stores
2. Search stores by name
3. Submit a rating (1-5 stars)
4. Modify your rating
5. Change password

### As Admin:

1. View Dashboard - see statistics
2. Go to Stores - add new store
3. Go to Users - add new user
4. Filter users by name/email/role
5. View user details

### As Store Owner:

1. Login with store owner account
2. View dashboard
3. See your average rating
4. See who rated your store

---

## 🆘 Troubleshooting

| Issue                  | Solution                                                       |
| ---------------------- | -------------------------------------------------------------- |
| MySQL connection error | Check DB credentials in `.env` file                            |
| Port 5000 in use       | Change `PORT` in `.env`                                        |
| npm packages error     | Run `npm cache clean --force` then `npm install`               |
| CORS error             | Ensure backend is running on port 5000                         |
| Can't submit rating    | Check password validation (8-16 chars, 1 uppercase, 1 special) |

---

## 📝 Form Requirements

### Password

- Length: 8-16 characters
- Example: `SecurePass@123`

### Name

- Length: 20-60 characters
- Example: `This Is A Valid Name`

### Email

- Standard email format
- Example: `user@example.com`

### Address

- Max 400 characters

### Rating

- 1-5 stars

---

## 🚀 Next Steps

1. Explore all features
2. Check API_DOCUMENTATION.md for API details
3. Read SETUP_GUIDE.md for advanced setup
4. Customize styling in CSS files
5. Add more features as needed

---

## 📚 Documentation

- **README.md** - Full project overview
- **SETUP_GUIDE.md** - Detailed setup instructions
- **API_DOCUMENTATION.md** - Complete API reference
- **PROJECT_SUMMARY.md** - Implementation details

---

## 💡 Tips

- Store user credentials somewhere safe
- Backup your database regularly
- Use strong passwords
- Test all user roles
- Check browser console for errors
- Use Chrome DevTools for debugging

---

**Happy coding! 🎉**
