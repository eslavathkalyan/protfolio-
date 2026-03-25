# Portfolio with Admin/Client Role-Based Authentication

This portfolio now includes a complete role-based authentication system with Admin and Client roles.

## Features Added

### 🔐 Authentication System
- **Login/Register** with JWT-like tokens
- **Role-based access control** (Admin vs Client)
- **Protected routes** with role validation
- **Session management** with localStorage

### 👥 User Roles & Permissions

#### Admin Role:
- ✅ **Full CRUD operations** on all data
- ✅ **User management** (view, edit, delete users)
- ✅ **Data management** (create, read, update, delete)
- ✅ **Access to admin dashboard** with statistics
- ✅ **Activity logging** (backend ready)

#### Client Role:
- ✅ **View all data** (read-only access)
- ✅ **Create new data** (write access)
- ❌ **Cannot edit existing data**
- ❌ **Cannot delete any data**
- ✅ **Access to client dashboard** with limited features

### 🎨 UI Components
- **Login/Register pages** with modern design
- **Admin Dashboard** with full management features
- **Client Dashboard** with read/create only features
- **Navigation integration** with auth state
- **Toast notifications** for user feedback
- **Responsive design** for all screen sizes

## Quick Start

### 1. Start the Application
```bash
# Start both frontend and backend together
npm run start:full

# Or start separately:
# Terminal 1 - Backend server
npm run server

# Terminal 2 - Frontend dev server  
npm run dev
```

### 2. Access Points
- **Portfolio**: http://localhost:5173
- **Login**: http://localhost:5173/login
- **Register**: http://localhost:5173/register
- **Admin Dashboard**: http://localhost:5173/admin
- **Client Dashboard**: http://localhost:5173/dashboard

### 3. Default Test Accounts
```
Admin Account:
Email: admin@example.com
Password: anypassword

Client Account:
Email: client@example.com
Password: anypassword
```

## File Structure

### New Authentication Files:
```
src/
├── contexts/
│   └── AuthContext.jsx          # Authentication state management
├── components/
│   ├── auth/
│   │   ├── Login.jsx            # Login page
│   │   ├── Register.jsx         # Registration page
│   │   └── ProtectedRoute.jsx   # Route protection wrapper
│   └── dashboard/
│       ├── AdminDashboard.jsx   # Admin dashboard with full CRUD
│       └── ClientDashboard.jsx  # Client dashboard with limited access
├── App.jsx                      # Updated with routing
└── components/
    └── SimpleNavigation.jsx     # Updated with auth buttons
```

### Backend Files:
```
server.js                        # Simple Express server with auth
data.json                        # Local data storage (for demo)
```

## API Endpoints

### Authentication:
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration  
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - User logout

### Data Management:
- `GET /api/data` - Get all data (both roles)
- `POST /api/data` - Create data (both roles)
- `PUT /api/data/:id` - Update data (admin only)
- `DELETE /api/data/:id` - Delete data (admin only)
- `GET /api/data/stats` - Get statistics (admin only)

### User Management:
- `GET /api/users` - Get all users (admin only)
- `DELETE /api/users/:id` - Delete user (admin only)

## Security Features

### Frontend Protection:
- ✅ Protected routes with role validation
- ✅ Role-based UI rendering
- ✅ Token-based authentication
- ✅ Automatic logout on token expiration

### Backend Protection:
- ✅ Token verification on all protected routes
- ✅ Role-based access control middleware
- ✅ Input validation and sanitization
- ✅ CORS configuration

## How It Works

1. **User Registration**: New users are assigned 'client' role by default
2. **Login**: Users receive a JWT-like token stored in localStorage
3. **Route Protection**: Each route checks authentication and role permissions
4. **Dashboard Access**: Based on user role, different dashboards are shown
5. **API Calls**: All API requests include the token for authentication
6. **Role Validation**: Backend validates user permissions for each operation

## Next Steps (Production)

For production deployment, consider:

1. **Real Database**: Replace `data.json` with MongoDB/PostgreSQL
2. **Proper JWT**: Use `jsonwebtoken` library with secure secrets
3. **Password Hashing**: Implement `bcrypt` for secure password storage
4. **Environment Variables**: Move sensitive data to `.env` files
5. **HTTPS**: Enable SSL/TLS for secure communication
6. **Rate Limiting**: Add API rate limiting
7. **Input Validation**: Use libraries like `joi` or `yup`

## Usage Examples

### As Admin:
1. Login with admin credentials
2. Access `/admin` dashboard
3. View all users and data
4. Create, edit, delete any data
5. Manage user accounts

### As Client:
1. Login or register
2. Access `/dashboard` 
3. View existing data (read-only)
4. Create new data entries
5. Cannot edit or delete existing data

## Integration Notes

The authentication system is **non-intrusive** to your existing portfolio:
- Original portfolio routes remain unchanged
- Navigation automatically shows auth buttons
- Portfolio sections work independently
- Clean separation between portfolio and dashboard features

## Troubleshooting

### Common Issues:
1. **Token not working**: Clear localStorage and login again
2. **Access denied**: Check user role permissions
3. **Server not running**: Ensure backend server is started
4. **CORS errors**: Verify backend is running on port 3001

### Development Tips:
- Use browser dev tools to inspect localStorage tokens
- Check network tab for API request status
- Console logs show authentication state changes
