# Quick Start Guide

## 🚀 Getting Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment
Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### Step 3: Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📋 What's Included

### Pages
- **`/register`** - User registration
- **`/login`** - User login  
- **`/dashboard`** - Main dashboard with dynamic sidebar

### Features
✅ JWT Authentication  
✅ Dynamic Sidebar from Backend  
✅ Protected Routes  
✅ Responsive Design  
✅ Form Validation  
✅ Error Handling  

---

## 🔌 Backend Integration

Your backend needs these 4 endpoints:

1. **`POST /auth/register`** - User registration
2. **`POST /auth/login`** - User login
3. **`POST /auth/logout`** - User logout
4. **`GET /menu/items`** - Get sidebar menu items

See `BACKEND_API_REQUIREMENTS.md` for full API specs.

---

## 🧪 Testing Without Backend

The app will work but show errors. To test:

1. Try registration/login (will fail gracefully)
2. Dashboard loads with fallback menu items:
   - Home
   - Profile

---

## 📁 Project Structure

```
├── app/
│   ├── dashboard/          # Dashboard with sidebar
│   ├── login/              # Login page
│   └── register/           # Registration page
├── components/
│   ├── layout/             # Navbar, Sidebar
│   └── ui/                 # Reusable components
├── lib/
│   ├── api/                # API client
│   ├── auth/               # Authentication
│   └── types.ts            # TypeScript types
```

---

## 🎨 Customization

### Change API URL
Edit `.env.local`:
```env
NEXT_PUBLIC_API_URL=https://your-api.com/api
```

### Add Menu Icons
Edit `components/layout/Sidebar.tsx`:
```typescript
const iconMap = {
  home: '🏠',
  newIcon: '🎯',  // Add here
};
```

### Modify Styling
All components use Tailwind CSS - just edit the className props.

---

## 🔒 Authentication Flow

1. User logs in → Gets JWT tokens
2. Tokens stored in localStorage
3. All API calls include token in header
4. Dashboard fetches dynamic menu items
5. Sidebar renders based on response

---

## 📚 Documentation

- **`README.md`** - Overview and features
- **`DOCUMENTATION.md`** - Complete documentation
- **`BACKEND_API_REQUIREMENTS.md`** - API specifications

---

## 🛠️ Available Scripts

```bash
# Development
npm run dev

# Production build
npm run build
npm start

# Linting
npm run lint
```

---

## ⚡ Pro Tips

1. **Keep `.env.local` secret** - Don't commit to git
2. **Backend must support CORS** for localhost:3000
3. **JWT tokens expire** - Implement refresh logic
4. **Menu items cached** - Refresh on login
5. **Mobile responsive** - Test on different screen sizes

---

## 🐛 Troubleshooting

### "Cannot connect to API"
- Check backend is running
- Verify `NEXT_PUBLIC_API_URL` is correct
- Check CORS settings

### "Unauthorized" errors
- Check JWT token in localStorage
- Verify token hasn't expired
- Check Authorization header format

### Menu not showing
- Check `/menu/items` endpoint response
- Verify JWT token is valid
- Check browser console for errors

---

## 🎯 Next Steps

1. ✅ Set up your backend API
2. ✅ Test registration and login
3. ✅ Configure menu items in database
4. ✅ Customize styling to match your brand
5. ✅ Add more dashboard pages
6. ✅ Deploy to production

---

## 📞 Need Help?

Check the documentation files or review the code - everything is well-commented and follows best practices.

**Happy coding! 🎉**
