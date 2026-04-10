# CoachIQ - AI-powered Medical Affairs Assistant

A clean, modern React dashboard for medical affairs professionals with AI-powered coaching and compliance monitoring.

## Project Overview

CoachIQ provides a comprehensive dashboard for managing:
- **Insights & Trends** - Track topics and trends in medical affairs
- **Coaching Feedback** - Receive targeted feedback on discussions
- **Next Best Actions** - Actionable suggestions and reminders
- **Compliance Monitoring** - Track compliance alerts and risk levels
- **AI Chatbot** - Interactive assistance for medical affairs queries

## Features

✨ **Components Built:**
- **Navbar** - Header with branding
- **Sidebar Navigation** - 5 menu options (Dashboard, Insights, Coaching, Compliance, Chatbot)
- **Dashboard Summary** - Key metrics cards
- **Insights Panel** - Topic trends with status indicators
- **Coaching Panel** - Priority-based feedback messages
- **Next Best Actions** - Actionable tasks with checkboxes
- **Compliance Alerts** - Risk level badges and warnings
- **Chatbot UI** - Interactive messaging interface with state management

## Tech Stack

- **React 18** - UI library with functional components and hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **JavaScript (ES6+)** - Modern JavaScript

## Project Structure

```
coachiq/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   ├── DashboardSummary.jsx
│   │   ├── InsightsPanel.jsx
│   │   ├── CoachingPanel.jsx
│   │   ├── NextBestActions.jsx
│   │   ├── ComplianceAlerts.jsx
│   │   └── ChatbotUI.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd react
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:5173
```

## Available Scripts

- `npm run dev` - Start development server on port 5173
- `npm run build` - Create production build in `dist/` folder
- `npm run preview` - Preview production build locally

## Component Details

### Navbar
- Displays "CoachIQ" branding with medical icon
- Responsive header with subtitle

### Sidebar
- Active menu item highlighting
- Icon-based navigation items
- Smooth transitions and hover effects

### DashboardSummary
- 3-card layout showing:
  - Total Interactions
  - Sentiment Summary
  - Key Insight
- Responsive grid layout

### InsightsPanel
- List of topics with trend indicators
- Color-coded trend status (Up/Down/Stable)

### CoachingPanel
- Priority-tagged feedback messages
- Color-coded priority levels (High/Medium/Low)
- Descriptive feedback text

### NextBestActions
- Checkable action items
- Strikethrough styling for completed items
- Interactive toggle functionality

### ComplianceAlerts
- Risk level badges
- Color-coded alert severity
- Icon-based visual indicators

### ChatbotUI
- Message display area
- User/assistant message differentiation
- Real-time message input
- Enter key send functionality
- Dummy AI responses

## Features Implemented

✅ React Functional Components
✅ useState Hook for State Management
✅ Tailwind CSS Styling
✅ Responsive Design (Mobile-First)
✅ Static Dummy Data
✅ Card-Based Layout
✅ Interactive Components (Chatbot, Checkboxes)
✅ Reusable Component Architecture
✅ No Backend/API Calls
✅ Clean, Modern UI/UX

## Responsive Design

The application is fully responsive and includes:
- Mobile-first approach
- `grid-cols-1` on mobile
- `md:grid-cols-*` for tablets
- `lg:grid-cols-*` for desktops
- Responsive sidebar/main layout

## Customization

### To modify data:
Edit the array definitions in each component (e.g., `insights`, `feedbackMessages`, etc.)

### To change colors:
Modify Tailwind classes (e.g., `bg-blue-600`, `text-red-800`)

### To add new components:
1. Create a new file in `src/components/`
2. Import it in `App.jsx`
3. Add menu item in Sidebar if needed

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Free to use and modify for any purpose.

## Notes

- This is a UI-only application with static data
- No backend integration required
- All data is hardcoded for demonstration
- Perfect as a starting point for adding real API integration later
