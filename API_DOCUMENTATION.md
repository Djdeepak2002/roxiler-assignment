# API Documentation

Base URL: `http://localhost:5000/api`

All requests should include the header:

```
Content-Type: application/json
```

Protected endpoints require:

```
Authorization: Bearer <JWT_TOKEN>
```

---

## Authentication Endpoints

### Register User

- **URL**: `/auth/register`
- **Method**: `POST`
- **Auth Required**: No
- **Body**:

```json
{
  "name": "John Doe Smith",
  "email": "john@example.com",
  "address": "123 Main Street, City",
  "password": "SecurePass@123"
}
```

- **Success Response** (201):

```json
{
  "success": true,
  "message": "User registered successfully"
}
```

- **Error Response** (400/500):

```json
{
  "success": false,
  "message": "Error description"
}
```

### Login

- **URL**: `/auth/login`
- **Method**: `POST`
- **Auth Required**: No
- **Body**:

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

- **Success Response** (200):

```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "name": "John Doe Smith",
    "email": "john@example.com",
    "role": "normal_user",
    "storeId": null
  }
}
```

### Change Password

- **URL**: `/auth/change-password`
- **Method**: `PUT`
- **Auth Required**: Yes
- **Body**:

```json
{
  "currentPassword": "OldPass@123",
  "newPassword": "NewPass@456"
}
```

- **Success Response** (200):

```json
{
  "success": true,
  "message": "Password changed successfully"
}
```

---

## Admin Endpoints

**All admin endpoints require `Authorization` header with admin role**

### Get Dashboard Statistics

- **URL**: `/admin/dashboard`
- **Method**: `GET`
- **Auth Required**: Yes (Admin)
- **Query Parameters**: None
- **Success Response** (200):

```json
{
  "success": true,
  "data": {
    "totalUsers": 5,
    "totalStores": 3,
    "totalRatings": 12
  }
}
```

### Get All Stores

- **URL**: `/admin/stores`
- **Method**: `GET`
- **Auth Required**: Yes (Admin)
- **Query Parameters**:
  - `search` (optional): Search term
  - `sortBy` (optional): name|email|rating (default: name)
  - `order` (optional): ASC|DESC (default: ASC)
- **Example**: `/admin/stores?search=store&sortBy=name&order=ASC`
- **Success Response** (200):

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Store Name",
      "email": "store@example.com",
      "address": "Store Address",
      "rating": 4.5
    }
  ]
}
```

### Add Store

- **URL**: `/admin/stores`
- **Method**: `POST`
- **Auth Required**: Yes (Admin)
- **Body**:

```json
{
  "name": "New Store",
  "email": "newstore@example.com",
  "address": "Store Address here"
}
```

- **Success Response** (201):

```json
{
  "success": true,
  "message": "Store added successfully",
  "storeId": 5
}
```

### Get All Users

- **URL**: `/admin/users`
- **Method**: `GET`
- **Auth Required**: Yes (Admin)
- **Query Parameters**:
  - `search` (optional): Search term
  - `sortBy` (optional): name|email|address|role (default: name)
  - `order` (optional): ASC|DESC (default: ASC)
  - `filter` (optional): JSON filter object
- **Example**: `/admin/users?search=john&sortBy=email&order=ASC`
- **Success Response** (200):

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John User",
      "email": "john@example.com",
      "address": "123 Main St",
      "role": "normal_user"
    }
  ]
}
```

### Add User

- **URL**: `/admin/users`
- **Method**: `POST`
- **Auth Required**: Yes (Admin)
- **Body**:

```json
{
  "name": "New Admin User",
  "email": "newadmin@example.com",
  "password": "AdminPass@123",
  "address": "Admin Address",
  "role": "admin"
}
```

- **Success Response** (201):

```json
{
  "success": true,
  "message": "User added successfully"
}
```

### Get User Details

- **URL**: `/admin/users/:userId`
- **Method**: `GET`
- **Auth Required**: Yes (Admin)
- **URL Parameters**:
  - `userId` (required): User ID
- **Success Response** (200):

```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "User Name",
    "email": "user@example.com",
    "address": "User Address",
    "role": "normal_user",
    "storeRating": null
  }
}
```

---

## Normal User Endpoints

**All user endpoints require `Authorization` header with normal_user role**

### Get Stores with User Ratings

- **URL**: `/user/stores`
- **Method**: `GET`
- **Auth Required**: Yes (Normal User)
- **Query Parameters**:
  - `search` (optional): Search term
  - `sortBy` (optional): name|address (default: name)
  - `order` (optional): ASC|DESC (default: ASC)
- **Success Response** (200):

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Store Name",
      "address": "Store Address",
      "overallRating": 4.5,
      "userRating": 5
    }
  ]
}
```

### Submit/Update Rating

- **URL**: `/user/ratings`
- **Method**: `POST`
- **Auth Required**: Yes (Normal User)
- **Body**:

```json
{
  "storeId": 1,
  "rating": 5
}
```

- **Success Response** (200):

```json
{
  "success": true,
  "message": "Rating submitted successfully"
}
```

- **Error Response** (400):

```json
{
  "success": false,
  "message": "Rating must be between 1 and 5"
}
```

### Get User's Ratings

- **URL**: `/user/ratings`
- **Method**: `GET`
- **Auth Required**: Yes (Normal User)
- **Success Response** (200):

```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "store_id": 1,
      "rating": 5,
      "name": "Store Name"
    }
  ]
}
```

---

## Store Owner Endpoints

**All store owner endpoints require `Authorization` header with store_owner role**

### Get Store Dashboard

- **URL**: `/store-owner/dashboard`
- **Method**: `GET`
- **Auth Required**: Yes (Store Owner)
- **Success Response** (200):

```json
{
  "success": true,
  "data": {
    "store": {
      "id": 1,
      "name": "Store Name",
      "email": "store@example.com",
      "address": "Store Address"
    },
    "averageRating": 4.5,
    "totalRatings": 8,
    "ratedUsers": [
      {
        "id": 1,
        "name": "User Name",
        "email": "user@example.com",
        "rating": 5
      }
    ]
  }
}
```

---

## Error Codes

- `200`: Success
- `201`: Created
- `400`: Bad Request (validation error)
- `401`: Unauthorized (no token or invalid token)
- `403`: Forbidden (insufficient permissions)
- `404`: Not Found
- `500`: Internal Server Error

---

## Response Format

All responses follow this format:

```json
{
  "success": true/false,
  "message": "Response message",
  "data": { /* optional */ },
  "token": "JWT token (for login only)"
}
```

---

## Validation Rules

### Name

- Minimum: 20 characters
- Maximum: 60 characters

### Email

- Standard email format

### Password

- Length: 8-16 characters
- Must include at least one uppercase letter
- Must include at least one special character (!@#$%^&\*)

### Address

- Maximum: 400 characters

### Rating

- Range: 1-5 (integer)

---

## Rate Limiting

Currently, no rate limiting is implemented. Consider adding this for production.

---

## CORS

CORS is enabled for all origins. Update in production for security.

---

## Example cURL Requests

### Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "Password@123"
  }'
```

### Get Stores (with Auth)

```bash
curl -X GET http://localhost:5000/api/admin/stores \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json"
```

### Submit Rating

```bash
curl -X POST http://localhost:5000/api/user/ratings \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "storeId": 1,
    "rating": 5
  }'
```
