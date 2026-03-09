# Backend API Requirements

This document outlines the backend API requirements for the Dynamic Dashboard frontend.

## Base URL
Configure in `.env.local`:
```
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## Required Endpoints

### 1. User Registration
**Endpoint:** `POST /auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Success Response (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-uuid-here",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Error Response (400):**
```json
{
  "message": "Validation failed",
  "errors": {
    "email": ["Email already exists"],
    "password": ["Password too weak"]
  }
}
```

---

### 2. User Login
**Endpoint:** `POST /auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-uuid-here",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

**Error Response (401):**
```json
{
  "message": "Invalid credentials"
}
```

---

### 3. User Logout
**Endpoint:** `POST /auth/logout`

**Headers:**
```
Authorization: Bearer {access_token}
```

**Request Body:**
```json
{}
```

**Success Response (200):**
```json
{}
```

---

### 4. Get Menu Items (Dynamic Sidebar)
**Endpoint:** `GET /menu/items`

**Headers:**
```
Authorization: Bearer {access_token}
```

**Success Response (200):**
```json
{
  "items": [
    {
      "id": "1",
      "label": "Dashboard",
      "icon": "home",
      "path": "/dashboard",
      "order": 1
    },
    {
      "id": "2",
      "label": "Users",
      "icon": "users",
      "path": "/dashboard/users",
      "order": 2,
      "children": [
        {
          "id": "2-1",
          "label": "All Users",
          "icon": "users",
          "path": "/dashboard/users/all",
          "order": 1
        },
        {
          "id": "2-2",
          "label": "Add User",
          "icon": "users",
          "path": "/dashboard/users/add",
          "order": 2
        }
      ]
    },
    {
      "id": "3",
      "label": "Analytics",
      "icon": "analytics",
      "path": "/dashboard/analytics",
      "order": 3
    },
    {
      "id": "4",
      "label": "Reports",
      "icon": "reports",
      "path": "/dashboard/reports",
      "order": 4
    },
    {
      "id": "5",
      "label": "Settings",
      "icon": "settings",
      "path": "/dashboard/settings",
      "order": 5,
      "children": [
        {
          "id": "5-1",
          "label": "Profile",
          "icon": "profile",
          "path": "/dashboard/settings/profile",
          "order": 1
        },
        {
          "id": "5-2",
          "label": "Notifications",
          "icon": "notifications",
          "path": "/dashboard/settings/notifications",
          "order": 2
        }
      ]
    }
  ]
}
```

**Error Response (401):**
```json
{
  "message": "Unauthorized"
}
```

---

## TypeScript Types

The frontend expects these types:

```typescript
interface User {
  id: string;
  email: string;
  name: string;
  role?: string;
}

interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user: User;
}

interface MenuItem {
  id: string;
  label: string;
  icon?: string;
  path: string;
  children?: MenuItem[];
  order?: number;
}

interface MenuResponse {
  items: MenuItem[];
}
```

## Supported Icons

The following icon names are supported in the `icon` field:
- `home`
- `dashboard`
- `users`
- `settings`
- `analytics`
- `reports`
- `profile`
- `notifications`
- `messages`
- `calendar`

Any other icon name will default to a generic icon (📌).

## Authentication Flow

1. **Registration/Login:**
   - User submits credentials
   - Backend validates and returns JWT tokens
   - Frontend stores tokens in localStorage
   - User is redirected to dashboard

2. **Authenticated Requests:**
   - All requests to protected endpoints include `Authorization: Bearer {token}` header
   - Backend validates token
   - Returns requested data or 401 if invalid

3. **Token Expiration:**
   - When access token expires, backend returns 401
   - Frontend clears tokens and redirects to login
   - User must log in again

4. **Logout:**
   - Frontend calls logout endpoint
   - Backend invalidates tokens (optional)
   - Frontend clears local storage and redirects to login

## CORS Configuration

Backend must allow requests from frontend origin:

```javascript
// Example for Express.js
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

## Security Recommendations

1. **Use HTTPS in production**
2. **Set appropriate token expiration times**
   - Access token: 15 minutes
   - Refresh token: 7 days
3. **Implement refresh token rotation**
4. **Validate all inputs on backend**
5. **Use secure password hashing (bcrypt, argon2)**
6. **Implement rate limiting**
7. **Add CSRF protection**
8. **Sanitize user inputs**

## Example Backend Implementation (Node.js/Express)

```javascript
// Example routes structure
app.post('/api/auth/register', registerController);
app.post('/api/auth/login', loginController);
app.post('/api/auth/logout', authenticateToken, logoutController);
app.get('/api/menu/items', authenticateToken, getMenuItemsController);
```

## Testing the Integration

Use tools like:
- **Postman** - Test API endpoints
- **Thunder Client** - VS Code extension
- **curl** - Command line testing

Example curl request:
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

## Database Schema Suggestions

### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'user',
  created_at TIMESTAMP DEFAULT NOW()
);
```

### Menu Items Table
```sql
CREATE TABLE menu_items (
  id UUID PRIMARY KEY,
  label VARCHAR(255) NOT NULL,
  icon VARCHAR(50),
  path VARCHAR(500) NOT NULL,
  parent_id UUID REFERENCES menu_items(id),
  order_index INTEGER,
  role_required VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);
```

## Notes

- All endpoints return JSON
- All timestamps should be ISO 8601 format
- Token should be JWT format
- Menu items can be role-based (optional)
- Children menu items should be nested in response
