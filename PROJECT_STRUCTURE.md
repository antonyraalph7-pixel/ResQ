# ResQ Project Structure

Complete documentation of the ResQ Emergency Rescue Application project structure.

## Overview

The ResQ application is a full-stack web application built with:
- **Frontend**: React 19 + TypeScript + Vite
- **Backend**: PHP 7.4+ with MySQL
- **Maps**: Leaflet with React Leaflet
- **Styling**: Tailwind CSS
- **PWA**: Progressive Web App support

## Directory Structure

```
Project resq/
│
├── public/                          # Public static assets
│   └── _redirects                   # Netlify redirects configuration
│
├── src/                             # React application source code
│   ├── api/                         # API client configuration
│   │   └── client.ts               # Axios client setup and error handling
│   │
│   ├── components/                  # Reusable React components
│   │   ├── ConnectionStatus.tsx    # Backend connection indicator
│   │   ├── InstallPrompt.tsx       # PWA install prompt
│   │   ├── Layout.tsx              # Main layout wrapper
│   │   └── MapComponent.tsx        # Leaflet map component
│   │
│   ├── context/                     # React Context (state management)
│   │   └── EmergencyContext.tsx    # Global state management
│   │
│   ├── lib/                         # Utility functions
│   │   └── utils.ts                # Helper utilities (clsx, cn, etc.)
│   │
│   ├── pages/                       # Page components (routes)
│   │   ├── CitizenHome.tsx         # Citizen dashboard/home
│   │   ├── DriverHome.tsx          # Driver dashboard/home
│   │   ├── DriverLogin.tsx         # Driver login page
│   │   ├── DriverRegister.tsx      # Driver registration page
│   │   └── Landing.tsx             # Landing/welcome page
│   │
│   ├── types/                       # TypeScript type definitions
│   │   └── index.ts                # Shared type definitions
│   │
│   ├── App.tsx                      # Main App component with routing
│   ├── main.tsx                     # Application entry point
│   └── index.css                    # Global styles and Tailwind imports
│
├── production_backend/               # PHP backend API
│   ├── accept_request.php           # Accept rescue request endpoint
│   ├── check_status.php             # Check request status endpoint
│   ├── cors.php                     # CORS configuration
│   ├── create_request.php           # Create rescue request endpoint
│   ├── database.sql                 # Database schema and initial setup
│   ├── db.php                       # Database connection configuration
│   ├── get_requests.php             # Get pending requests endpoint
│   ├── login_driver.php             # Driver authentication endpoint
│   ├── register_driver.php          # Driver registration endpoint
│   └── update_location.php          # Update driver location endpoint
│
├── dist/                            # Production build output (generated)
│   ├── assets/                      # Compiled JS/CSS assets
│   ├── index.html                   # Production HTML
│   ├── manifest.webmanifest         # PWA manifest
│   ├── registerSW.js                # Service worker registration
│   └── sw.js                        # Service worker
│
├── node_modules/                    # npm dependencies (generated)
│
├── .env.example                     # Environment variables template
├── .gitignore                       # Git ignore rules
├── eslint.config.js                 # ESLint configuration
├── eslint.dualite.config.js         # Dualite ESLint config
├── index.html                       # Development HTML entry point
├── netlify.toml                     # Netlify deployment configuration
├── package.json                     # npm package configuration
├── package-lock.json                # npm lock file
├── postcss.config.js                # PostCSS configuration
├── tailwind.config.js               # Tailwind CSS configuration
├── tsconfig.json                    # TypeScript configuration
├── tsconfig.app.json                # TypeScript app config
├── tsconfig.dualite.json            # Dualite TypeScript config
├── tsconfig.node.json               # TypeScript node config
├── vite.config.ts                   # Vite build configuration
├── README.md                        # Main project documentation
├── API_DOCUMENTATION.md             # Complete API documentation
└── PROJECT_STRUCTURE.md             # This file
```

## Frontend Architecture

### Component Hierarchy

```
App
└── EmergencyProvider (Context)
    └── BrowserRouter
        └── Routes
            └── Layout
                ├── Landing (Route: /)
                ├── CitizenHome (Route: /citizen)
                ├── DriverHome (Route: /driver)
                ├── DriverLogin (Route: /driver/login)
                └── DriverRegister (Route: /driver/register)
        ├── InstallPrompt
        └── ConnectionStatus
```

### State Management

The application uses React Context API for global state management:

**EmergencyContext** provides:
- `activeRequest`: Current active rescue request
- `currentDriver`: Logged-in driver information
- `currentUserRole`: Current user role ('citizen' | 'driver' | null)
- `pendingRequests`: List of pending requests (for drivers)
- `isBackendConnected`: Backend connection status
- Methods: `createRequest`, `acceptRequest`, `cancelRequest`, `completeRequest`, etc.

### Routing

Uses React Router v7:
- `/` - Landing page
- `/citizen` - Citizen dashboard
- `/driver` - Driver dashboard (protected)
- `/driver/login` - Driver login
- `/driver/register` - Driver registration

## Backend Architecture

### API Endpoints

All endpoints are in the `production_backend/` directory:

1. **Authentication**
   - `register_driver.php` - Driver registration
   - `login_driver.php` - Driver login

2. **Request Management**
   - `create_request.php` - Create rescue request
   - `get_requests.php` - Get pending requests
   - `accept_request.php` - Accept request
   - `check_status.php` - Check request status

3. **Driver Management**
   - `update_location.php` - Update driver GPS location

### Database Schema

**drivers** table:
- Stores driver information
- Includes location (lat/lng)
- Availability status
- Vehicle information

**requests** table:
- Stores rescue requests
- Links to drivers via `driver_id`
- Tracks status (pending, accepted, completed, cancelled)

### Security

- **Password Hashing**: Uses PHP's `password_hash()` function
- **SQL Injection Prevention**: Uses prepared statements (PDO)
- **CORS**: Configured in `cors.php`
- **Input Validation**: Basic validation in endpoints

## Build Process

### Development

```bash
npm run dev          # Start Vite dev server (port 5173)
```

### Production Build

```bash
npm run build        # Build for production (output to dist/)
npm run preview      # Preview production build locally
```

### Linting

```bash
npm run lint         # Run ESLint
npm run lint:dualite # Run Dualite ESLint config
```

## Configuration Files

### Frontend

- **vite.config.ts**: Vite build configuration, PWA plugin setup
- **tsconfig.json**: TypeScript compilation options
- **tailwind.config.js**: Tailwind CSS customization
- **package.json**: Dependencies and scripts

### Backend

- **db.php**: Database connection configuration
- **cors.php**: CORS headers configuration
- **database.sql**: Database schema

### Environment

Create a `.env` file in the root directory:
```
VITE_API_URL=http://localhost/production_backend
```

## Key Technologies

### Frontend Dependencies

- **react** (^19.1.0): UI framework
- **react-dom** (^19.1.0): React DOM renderer
- **react-router-dom** (^7.11.0): Routing
- **axios** (^1.9.0): HTTP client
- **leaflet** (^1.9.4): Map library
- **react-leaflet** (^5.0.0): React wrapper for Leaflet
- **tailwindcss** (^3.4.1): Utility-first CSS
- **framer-motion** (^12.23.26): Animation library
- **lucide-react** (^0.511.0): Icon library

### Backend

- **PHP 7.4+**: Server-side scripting
- **MySQL 5.7+**: Database
- **PDO**: Database abstraction layer

## Deployment

### Frontend Deployment

1. Build: `npm run build`
2. Deploy `dist/` folder to:
   - Netlify (see `netlify.toml`)
   - Vercel
   - Any static hosting service

### Backend Deployment

1. Upload `production_backend/` to web server
2. Configure database in `db.php`
3. Import `database.sql`
4. Ensure PHP and MySQL are installed

## Development Workflow

1. **Start Backend**: Run PHP server or configure Apache/Nginx
2. **Start Frontend**: Run `npm run dev`
3. **Make Changes**: Edit files in `src/` or `production_backend/`
4. **Test**: Test in browser at `http://localhost:5173`
5. **Build**: Run `npm run build` for production

## File Naming Conventions

- **Components**: PascalCase (e.g., `MapComponent.tsx`)
- **Utilities**: camelCase (e.g., `utils.ts`)
- **Pages**: PascalCase (e.g., `CitizenHome.tsx`)
- **Types**: camelCase interfaces/types (e.g., `index.ts`)
- **PHP Files**: snake_case (e.g., `create_request.php`)

## Best Practices

1. **Type Safety**: Use TypeScript types throughout
2. **Error Handling**: Always handle API errors gracefully
3. **State Management**: Use Context for global state
4. **Security**: Never expose sensitive data to frontend
5. **Performance**: Use React.memo for expensive components
6. **Code Style**: Follow ESLint rules

## Future Enhancements

Potential improvements:
- Add admin dashboard
- Real-time updates using WebSockets
- Push notifications
- Advanced map features (routing, traffic)
- Driver rating system
- Request history
- Analytics dashboard
- Mobile app version

---

For more information, see:
- [README.md](README.md) - Setup and usage
- [API_DOCUMENTATION.md](API_DOCUMENTATION.md) - Complete API reference
