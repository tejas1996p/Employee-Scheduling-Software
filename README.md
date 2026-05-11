# Employee Scheduling Software

A comprehensive workforce management application built with React, Vite, and Tailwind CSS. This software provides a complete solution for managing employee schedules, time tracking, team communication, and HR management.

## Project Overview

**Employee Scheduling Software** is a modern web application designed for businesses to efficiently manage their workforce. It offers features for scheduling shifts, tracking employee time, managing swap requests, handling time-off requests, team communication, and generating analytical reports.

## Features

### Dashboard
- Real-time overview of team status and daily operations
- Key metrics display (total employees, today's shifts, weekly hours, labor costs)
- Today's schedule view with employee assignments
- Announcements section for team-wide communications
- Attendance overview with on-time, late, and absent statistics
- Quick action buttons for common tasks

### Schedule Management
- Interactive weekly calendar view with drag-and-drop functionality
- Visual shift representation with color-coded employee badges
- Support for open shifts (unassigned positions)
- Shift creation modal for adding new shifts
- Employee filtering by department or role
- Navigation between weeks

### Time Clock
- Real-time clock in/out functionality
- Live clock display showing current time
- Today's activity tracking showing all clocked-in employees
- Weekly timesheet view with employee hour summaries
- Automatic hour calculation for each shift

### Shift Management
- Shift swap request system with approval workflow
- Time-off request management (vacation, sick, personal)
- Open shift board for employees to pick up available shifts
- Status tracking (pending, approved, rejected)
- Request reason and details

### Team Management
- Employee directory with search functionality
- Real-time messaging system
- Employee status indicators (active, on-leave)
- Contact information display (email, phone)
- Direct message conversations

### HR Management
- Employee profile management
- Contact and employment details view
- Document management section
- Onboarding task tracking with progress indicators
- New hire checklist system

### Reports & Analytics
- Attendance reports with on-time rates and trends
- Labor cost analysis with budget tracking
- Schedule vs actual hours comparison
- Department-wise hour distribution
- Performance tracking and top performers

## Technology Stack

- **Frontend Framework**: React 19.2.4
- **Build Tool**: Vite 8.0.1
- **Routing**: React Router DOM 7.13.2
- **Styling**: Tailwind CSS 3.4.17
- **Icons**: Lucide React 1.7.0
- **Date Handling**: date-fns 4.1.0
- **Language**: JavaScript (ES6+)

## Project Structure

```
employee-scheduling-software/
├── src/
│   ├── components/          # Reusable UI components
│   ├── context/
│   │   └── AppContext.jsx   # Global state management
│   ├── data/
│   │   └── mockData.js      # Sample data for demo
│   ├── layouts/
│   │   └── MainLayout.jsx   # Main application layout
│   ├── pages/               # Page components
│   │   ├── Dashboard.jsx    # Main dashboard
│   │   ├── Schedule.jsx     # Schedule management
│   │   ├── TimeClock.jsx    # Time tracking
│   │   ├── Shifts.jsx       # Shift & swap management
│   │   ├── Team.jsx         # Team & messaging
│   │   ├── HR.jsx           # HR management
│   │   └── Reports.jsx      # Analytics & reports
│   ├── App.jsx              # Root application component
│   ├── App.css              # Application styles
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML entry point
├── package.json             # Project dependencies
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
└── postcss.config.js        # PostCSS configuration
```

## How It Works

### State Management
The application uses React Context API for global state management. The `AppContext` provides centralized state for:
- Employee data
- Shifts and schedules
- Swap and time-off requests
- Messages and announcements
- Timesheet entries
- Notifications

### Navigation
React Router handles client-side routing with a sidebar navigation layout. Each route corresponds to a specific feature page.

### Data Flow
1. **Mock Data**: The application starts with pre-populated sample data in `mockData.js`
2. **State Updates**: User actions trigger state updates through context functions
3. **UI Updates**: React re-renders components when state changes
4. **Persistence**: Data is stored in memory (would connect to a backend in production)

### Key Components

#### MainLayout
- Provides the sidebar navigation
- Manages sidebar open/close state
- Displays user profile and notifications
- Renders page content through Outlet component

#### AppContext
- Manages all application state
- Provides CRUD operations for shifts, requests, messages
- Handles clock in/out functionality
- Manages notification system

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd employee-scheduling-software
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## User Roles and Permissions

The application includes sample employee data with different roles:
- **Manager**: Sarah Johnson (Administrator access)
- **Shift Lead**: Mike Chen (Supervisory role)
- **Staff**: Various employees with different departments

Current user can be switched by modifying the `currentUser` state in `AppContext.jsx`.

## Sample Data

The application comes with pre-populated demo data:
- 12 employees across various roles and departments
- 3 weeks of generated shift schedules
- Sample swap requests and time-off requests
- Sample messages and announcements
- Historical time entries for reports

## Future Enhancements

Potential improvements for a production version:
- Backend API integration for persistent storage
- User authentication and authorization
- Email and SMS notifications
- Mobile-responsive design optimization
- Advanced reporting with export capabilities
- Integration with payroll systems
- Calendar sync (Google Calendar, Outlook)
- AI-powered schedule optimization
- Employee self-service portal

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is for demonstration purposes.

## Support

For questions or support, please refer to the project documentation or contact the development team.