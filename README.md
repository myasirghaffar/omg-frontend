# React + Vite Auth Dashboard

A modern, responsive dashboard application built with React, Vite, and TailwindCSS featuring role-based authentication and a clean, scalable architecture.

## Features

- ✅ **Modern Tech Stack**: React 18, Vite, TailwindCSS
- ✅ **Role-Based Authentication**: Admin, Manager, and User roles with different permissions
- ✅ **Responsive Design**: Mobile-first approach with TailwindCSS
- ✅ **Protected Routes**: Role-based route protection
- ✅ **Clean Architecture**: Scalable folder structure
- ✅ **Reusable Components**: Button, Modal, Input, and more
- ✅ **Dashboard Analytics**: Role-based dashboard with different views
- ✅ **User Management**: Admin panel for managing users
- ✅ **Settings Panel**: User profile and account settings

## Demo Credentials

Use these credentials to test different user roles:

| Role    | Username | Password   | Access Level         |
| ------- | -------- | ---------- | -------------------- |
| Admin   | admin    | admin123   | Full access          |
| Manager | manager  | manager123 | Limited admin access |
| User    | user     | user123    | Basic access         |

## Project Structure

\`\`\`
src/
├── components/ # Reusable UI components
│ ├── ui/ # Basic UI components (Button, Modal, Input)
│ ├── layout/ # Layout components (Navbar, Sidebar)
│ ├── ProtectedRoute.jsx
│ └── PublicRoute.jsx
├── context/ # React Context providers
│ └── AuthContext.jsx
├── hooks/ # Custom React hooks
│ ├── useLocalStorage.js
│ └── useApi.js
├── layouts/ # Page layouts
│ ├── PublicLayout.jsx
│ └── DashboardLayout.jsx
├── pages/ # Page components
│ ├── public/ # Public pages
│ ├── auth/ # Authentication pages
│ ├── dashboard/ # Dashboard pages
│ ├── Unauthorized.jsx
│ └── NotFound.jsx
├── utils/ # Utility functions
│ ├── constants.js
│ └── helpers.js
├── assets/ # Static assets
├── App.jsx # Main App component
├── main.jsx # Entry point
└── index.css # Global styles
\`\`\`

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   \`\`\`bash
   git clone <repository-url>
   cd react-vite-auth-dashboard
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

3. Start the development server:
   \`\`\`bash
   npm run dev
   \`\`\`

4. Open your browser and navigate to \`http://localhost:5173\`

### Build for Production

\`\`\`bash
npm run build
\`\`\`

### Preview Production Build

\`\`\`bash
npm run preview
\`\`\`

## Available Scripts

- \`npm run dev\` - Start development server
- \`npm run build\` - Build for production
- \`npm run preview\` - Preview production build
- \`npm run lint\` - Run ESLint

## Authentication System

The application uses a context-based authentication system with the following features:

- **Role-based access control** with three user levels
- **Protected routes** that redirect unauthorized users
- **Persistent login state** using localStorage
- **Automatic token refresh** (ready for API integration)

### User Roles and Permissions

- **Admin**: Full access to all features including user management
- **Manager**: Access to analytics, reports, and dashboard
- **User**: Basic dashboard access and settings

## Components

### UI Components

- **Button**: Customizable button with multiple variants
- **Modal**: Accessible modal component with backdrop
- **Input**: Form input with label and error handling
- **Navbar**: Responsive navigation bar
- **Sidebar**: Dashboard sidebar with role-based menu items

### Layout Components

- **PublicLayout**: Layout for public pages with navbar
- **DashboardLayout**: Layout for dashboard pages with sidebar

## Routing

The application uses React Router v6 with the following route structure:

- \`/\` - Home page (public)
- \`/about\` - About page (public)
- \`/contact\` - Contact page (public)
- \`/login\` - Login page (public, redirects if authenticated)
- \`/dashboard\` - Main dashboard (protected)
- \`/dashboard/analytics\` - Analytics page (manager/admin only)
- \`/dashboard/users\` - User management (admin only)
- \`/dashboard/settings\` - User settings (protected)

## Styling

The project uses TailwindCSS for styling with:

- **Responsive design** with mobile-first approach
- **Custom color palette** with primary and gray colors
- **Component classes** for consistent styling
- **Dark mode ready** (can be easily implemented)

## API Integration

The project is structured to easily integrate with a backend API:

- **AuthContext** ready for API authentication
- **useApi hook** for data fetching
- **Constants file** with API endpoints
- **Error handling** built into components

## Future Enhancements

- [ ] Dark mode toggle
- [ ] Real-time notifications
- [ ] Data visualization charts
- [ ] File upload functionality
- [ ] Advanced user permissions
- [ ] API integration
- [ ] Unit and integration tests

## Contributing

1. Fork the repository
2. Create a feature branch (\`git checkout -b feature/amazing-feature\`)
3. Commit your changes (\`git commit -m 'Add some amazing feature'\`)
4. Push to the branch (\`git push origin feature/amazing-feature\`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

If you have any questions or need help with the project, please open an issue on GitHub.
