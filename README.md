
# Chronex ERP System

## Main Objective
Chronex is a next-generation ERP (Enterprise Resource Planning) system designed for educational institutions. Its main objective is to provide a smart, AI-powered platform for managing timetables, resources, and operations efficiently, with a modern, user-friendly interface for admins, faculty, and students.

## Features Implemented So Far

### Project Structure & Tech Stack
- **Backend:** Python (Flask), MySQL, OR-Tools for timetable optimization
- **Frontend:** HTML, Tailwind CSS, custom CSS, JavaScript, jsPDF, html2pdf.js, jsPDF-autotable, html2canvas
- **Organization:** Modular folder structure for backend, frontend, dashboards, static assets, and database

### UI/UX & Navigation
- Modern landing page with 3D clouds, navy/white theme, and animated modules
- Responsive login/signup page with navy/white theme, role selection, and password show/hide
- Sidebar navigation for dashboard sections (Dashboard, Admin Control, Class Timetable, Faculty Schedule, Room Occupancy, Reports, Settings)
- Sidebar toggle, notification panel, and profile panel for enhanced interactivity

### Dashboard & Admin Features
- Multiple dashboard pages for different user roles and data views
- Dynamic export PDF functionality for all dashboard sections (context-aware, with watermark, attractive tables, and timetable chart)
- Share link popup for easy sharing of reports
- Print preview and export all reports as PDF from the reports page
- Profile and settings page with editable fields (name, email, phone, college ID, about college, profile photo upload)
- Password and security section with show/hide password and 2FA toggle

### Backend & Data
- Flask backend with modular routes for authentication, user, and admin
- MySQL database integration with schema and helper scripts
- OR-Tools integration for timetable generation (minimal working example)

### Visuals & Theming
- Consistent navy blue and white color scheme across all pages
- 3D clouds and grid backgrounds for a modern, engaging look
- Clean, accessible forms and cards

## How to Use
1. Start from the landing page (index.html) and click "Get Started" to go to the login page.
2. Log in or sign up with your role (Student, Teacher, Admin).
3. Navigate through the dashboard, manage timetables, export data, and update your profile/settings.

## Next Steps / Possible Enhancements
- Full backend integration for all forms and data
- Real-time timetable generation and conflict resolution
- Notifications, analytics, and advanced reporting
- User management and permissions
- Mobile responsiveness and accessibility improvements

---

This README summarizes all major features and objectives implemented so far in the Chronex ERP project. For more details, see the code and comments in each module.
