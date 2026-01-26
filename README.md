# Chronex ERP System

## Main Objective
Chronex is a next-generation ERP (Enterprise Resource Planning) system designed for educational institutions. Its main objective is to provide a smart, AI-powered platform for managing timetables, resources, and operations efficiently, with a modern, user-friendly interface for admins, faculty, and students.

## Features Implemented So Far

### Project Structure & Tech Stack
- **Backend:** Python (Flask), MySQL, Google OR-Tools for timetable optimization
- **Frontend:** HTML, Tailwind CSS, custom CSS, JavaScript, jsPDF, html2pdf.js, jsPDF-autotable, html2canvas
- **Organization:** Modular folder structure for backend, frontend, dashboards, static assets, and database

### UI/UX & Navigation
- Modern landing page with 3D clouds, navy/white theme, and animated modules
- Responsive login/signup page with navy/white theme, role selection, and password show/hide
- Sidebar navigation for dashboard sections (Dashboard, Admin Control, Class Timetable, Faculty Schedule, Room Occupancy, Reports, Settings)
- Sidebar toggle, notification panel, and profile panel for enhanced interactivity

### Dashboard & Admin Features
- Multiple dashboard pages for different user roles and data views
- Real-time dashboard stats (classes, faculty, rooms, conflicts) with live updates after timetable generation
- Dynamic export PDF functionality for all dashboard sections (context-aware, with watermark, attractive tables, and timetable chart)
- Share link popup for easy sharing of reports
- Print preview and export all reports as PDF from the reports page
- Profile and settings page with editable fields (name, email, phone, college ID, about college, profile photo upload)
- Password and security section with show/hide password and 2FA toggle

### Backend & Data
- Flask backend with modular routes for authentication, user, and admin
- MySQL database integration with full schema: users, classes, faculty_details, rooms, timetable, constraints
- OR-Tools integration for timetable generation (fetches all data, applies constraints, saves optimized schedule)
- RESTful API endpoints for constraints management (CRUD: add, edit, delete, list)
- Real-time dashboard stats endpoint

### Constraints Management
- Admin Control section for adding, editing, deleting, and listing timetable constraints
- Example constraints: No Faculty Overlap, Max Hours Per Day, Lab Sessions Together, Room Capacity, Lunch Break, No Classes on Friday, Fixed Room for Subject, Max Consecutive Classes
- Constraints stored in MySQL and used by OR-Tools for timetable generation

### Visuals & Theming
- Consistent navy blue and white color scheme across all pages
- 3D clouds and grid backgrounds for a modern, engaging look
- Clean, accessible forms and cards

### Database Setup
- Automated schema.sql for all tables
- Example constraints inserted for immediate use

### How to Use
1. Start from the landing page (index.html) and click "Get Started" to go to the login page.
2. Log in or sign up with your role (Student, Teacher, Admin).
3. Navigate through the dashboard, manage timetables, export data, and update your profile/settings.
4. Use Admin Control to manage constraints and generate optimized timetables.

## Recent Updates (Jan 2026)
- Dashboard now shows total classes and faculty per semester (not just totals)
- Added backend API to clear all rooms and references instantly
- Registration form and assignment UI improved for dynamic row logic and error handling
- Subject dropdown in assignment card now filters by selected semester
- requirements.txt updated with all necessary dependencies (Flask, flask-cors, mysql-connector-python, python-dotenv, requests, or-tools)
- Bugfixes: Room/subject/faculty cleanup, dashboard stats accuracy, and notification panel logic

## Setup
1. Install Python dependencies:
   ```bash
   pip install -r backend/requirements.txt
   ```
2. Configure your MySQL database and .env file as per backend/config.py
3. Run the backend:
   ```bash
   python backend/app.py
   ```
4. Open frontend/index.html or dashboards/admin_dashboard.html in your browser

## Next Steps / Possible Enhancements
- Advanced conflict resolution and analytics
- User management and permissions
- Mobile responsiveness and accessibility improvements
- Export/share timetable as PDF/Excel and public links


This README summarizes all major features and objectives implemented so far in the Chronex ERP project, including the latest work on constraints, timetable generation, and real-time dashboard updates. For more details, see the code and comments in each module.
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
