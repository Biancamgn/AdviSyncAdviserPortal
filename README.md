# Adviser Portal

A standalone portal for academic advisers to manage student advising, schedule consultations, and respond to student concerns.

## Overview

This is an independent portal for faculty advisers to:
- View assigned advisees and their academic progress
- Review and approve student advising forms and study plans
- Schedule and manage student appointments
- Track student concerns and send responses
- Access student academic records and transcripts
- Manage adviser profile and availability slots
- Send notifications and reminders to advisees

## Structure

```
adviser-portal/
├── index.html                      # Login page
├── academic-advising.html         # Advising forms dashboard
├── my-advisees.html               # Advisee list and status
├── advising-forms.html            # Advising form details
├── advising-schedule.html         # Appointment scheduling
├── adviser-student-concerns.html  # Student concerns management
├── adviser-profile.html           # Adviser profile settings
├── adviser-settings.html          # Adviser preferences
├── email-system.html              # Email notifications
├── js/
│   ├── auth.js                   # Authentication (mock-based)
│   ├── mock-data.js              # All hardcoded sample data
│   ├── shared.js                 # Shared utilities
│   ├── academic-advising.js      # Advising forms logic
│   ├── adviser-*.js              # Feature-specific logic
│   ├── advising-*.js             # Advising tools logic
│   ├── my-advisees.js            # Advisee management
│   └── notifications.js          # Notification handling
├── css/
│   ├── style.css                 # Main stylesheet
│   ├── dashboard.css             # Dashboard styles
│   ├── shared.css                # Shared component styles
│   ├── academic-advising.css     # Advising styles
│   └── adviser-*.css             # Feature-specific styles
└── components/
    ├── sidebar.html              # Navigation sidebar
    └── topbar.html               # Top navigation bar
```

## Demo Credentials

```
ID: P001
Password: dlsu0001
Role: Adviser
```

**Assigned Advisees:** 3 students (Juan Dela Cruz, Maria Garcia, Ana Morales)

## Features

- **My Advisees** - View list of assigned advisees with academic status
- **Advising Forms** - Review, approve, and manage student advising forms
- **Study Plans** - View and approve student study plans with course selection
- **Appointment Management** - Schedule consultation slots and manage appointments
- **Student Concerns** - Respond to student concerns and maintain conversation threads
- **Academic Records** - Access student grades, transcripts, and GPA
- **Adviser Profile** - Manage personal profile and contact information
- **Settings** - Configure availability slots and notification preferences
- **Email System** - Send emails and notifications to advisees

## Data

All data is hardcoded in `js/mock-data.js` with realistic sample values:
- 1 adviser profile with 3 advisees
- 10 course definitions
- 3 academic terms
- Sample advising forms and study plans
- Appointment availability slots
- Student concerns and conversations
- Academic records and transcripts

## No External Dependencies

This portal has **NO backend dependencies**:
- ❌ Supabase removed
- ❌ No API calls
- ❌ No database connections
- ✅ All data is hardcoded
- ✅ Self-contained and portable
- ✅ Works offline

## Setup & Running

1. Open `index.html` in a web browser
2. Login with demo credentials (ID: P001, Password: dlsu0001)
3. Browse the advising dashboard

## To Use Your Own Data

Edit `js/mock-data.js` and replace the hardcoded values with:
- Your adviser profile information
- Your assigned advisees
- Your course catalog
- Your academic terms
- Your advising forms and study plans
- Your appointment availability

## Technology Stack

- HTML5
- CSS3 (Bootstrap 5)
- Vanilla JavaScript (no frameworks)
- LocalStorage for session management

## Notes

- This is a standalone demo/prototype
- All authentication is session-based (localStorage)
- Email sending is simulated - no actual emails are sent
- To implement real features, replace mock data with API calls

## For Production

To migrate to a real backend:
1. Set up your database schema matching the tables defined in `js/mock-data.js`
2. Replace `mock-data.js` with actual API calls
3. Update `auth.js` to use real authentication
4. Implement actual email sending in `email-system.js`
5. Connect to your backend service

---

**Created:** 2024-04-08
**Version:** 1.0.0
