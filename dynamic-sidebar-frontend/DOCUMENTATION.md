# Dynamic Dashboard - Complete Documentation

## Overview

Production-level Next.js dashboard with JWT authentication, dynamic sidebar based on backend responses, and modern UI.

## Features Implemented

### ✅ Authentication System
- User registration with validation
- Login with JWT token management  
- Automatic token storage and refresh
- Protected routes with middleware
- Secure logout

### ✅ Dynamic Sidebar
- Menu items fetched from backend API
- Support for nested menu items
- Responsive mobile design
- Expandable/collapsible sections
- Active route highlighting
- Icon support

### ✅ Modern UI Components
- Reusable Input, Button, Card components
- Loading states and spinners
- Alert/notification system
- Responsive design with Tailwind CSS

## Pages

1. **`/register`** - User registration
2. **`/login`** - User login
3. **`/dashboard`** - Protected dashboard with dynamic sidebar

## Expected Backend API

### Authentication Endpoints

**POST `/auth/register`**
```typescript
Request:
{
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

Response:
{
  access_token: string;
  refresh_token: string;
  user: {
    id: string;
    email: string;
    name: string;
  }
}
```

**POST `/auth/login`**
```typescript
Request:
{
  email: string;
  password: string;
}

Response:
{
  access_token: string;
  refresh_token: string;
  user: {
    id: string;
    email: string;
    name: string;
  }
}
```

**POST `/auth/logout`** (Requires JWT)
```typescript
Request: {} (empty)
Response: {} (empty)
```

### Menu Endpoints

**GET `/menu/items`** (Requires JWT)
```typescript
Response:
{
  items: [
    {
      id: string;
      label: string;
      icon?: string;  // Optional: 'home', 'dashboard', 'users', etc.
      path: string;    // e.g., '/dashboard/profile'
      order?: number;  // Optional: for sorting
      children?: MenuItem[];  // Optional: nested menu items
    }
  ]
}
```

### Example Menu Response
```json
{
  "items": [
    {
      "id": "1",
      "label": "Home",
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
          "path": "/dashboard/users/all",
          "order": 1
        },
        {
          "id": "2-2",
          "label": "Add User",
          "path": "/dashboard/users/add",
          "order": 2
        }
      ]
    },
    {
      "id": "3",
      "label": "Settings",
      "icon": "settings",
      "path": "/dashboard/settings",
      "order": 3
    }
  ]
}
```

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   # Create .env.local file
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

3. **Run development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Supported Menu Icons

- `home` 🏠
- `dashboard` 📊
- `users` 👥
- `settings` ⚙️
- `analytics` 📈
- `reports` 📄
- `profile` 👤
- `notifications` 🔔
- `messages` 💬
- `calendar` 📅

## Authentication Flow

1. User registers/logs in
2. Backend returns JWT tokens (access + refresh)
3. Tokens stored in localStorage
4. All subsequent API requests include JWT in Authorization header
5. On 401 response, user is redirected to login
6. Logout clears tokens and redirects to login

## Project Structure

```
dynamic-sidebar-frontend/
├── app/
│   ├── dashboard/
│   │   ├── layout.tsx           # Dashboard wrapper with sidebar
│   │   └── page.tsx              # Dashboard home
│   ├── login/page.tsx            # Login page
│   ├── register/page.tsx         # Registration page
│   ├── layout.tsx                # Root layout with AuthProvider
│   └── page.tsx                  # Home (redirects)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # Top navigation
│   │   └── Sidebar.tsx           # Dynamic sidebar
│   └── ui/
│       ├── Alert.tsx
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       └── Loading.tsx
├── lib/
│   ├── api/
│   │   ├── client.ts             # API client
│   │   └── index.ts              # API methods
│   ├── auth/
│   │   ├── AuthContext.tsx       # Auth state
│   │   └── token.ts              # Token utils
│   ├── constants.ts
│   ├── types.ts
│   └── validation.ts
└── middleware.ts                 # Route protection
```

## Key Technologies

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React Context API**
- **JWT Authentication**

## Error Handling

- Form validation errors displayed inline
- API errors shown in alert banners
- Network errors caught and displayed
- 401 responses trigger logout and redirect
- Fallback menu items if backend fails

## Security Features

- JWT tokens stored securely
- Protected routes via middleware
- Automatic token refresh
- CSRF protection via SameSite cookies
- Input validation on client and server

## Customization

### Adding New Menu Icons
Edit `components/layout/Sidebar.tsx`:
```typescript
const iconMap: Record<string, string> = {
  home: '🏠',
  yourIcon: '🎯',  // Add your icon here
};
```

### Changing API Base URL
Update `.env.local`:
```
NEXT_PUBLIC_API_URL=https://your-api.com/api
```

### Styling Customization
All components use Tailwind CSS. Modify classes in component files.

## Testing the App

### Without Backend
The app will:
- Allow registration/login form submission
- Show error if backend is unavailable
- Load fallback menu items on dashboard

### With Backend
Ensure backend implements the API endpoints above.

## Production Deployment

1. Set environment variables
2. Build: `npm run build`
3. Deploy to Vercel, Netlify, or your hosting provider
4. Ensure API URL is correct for production

## Support

For issues or questions, check:
- Next.js documentation
- TypeScript handbook
- Tailwind CSS docs
