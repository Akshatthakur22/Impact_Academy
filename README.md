📘 Impact Academy – Complete Web Management System
A role-based, scalable, 3-tier web platform built using Next.js, FastAPI, PostgreSQL, Razorpay & RBAC.

￼
￼
🧩 1. Overview
Impact Academy is a modern, secure, and scalable web system designed to manage:
* Students
* Coaches
* Parents
* Attendance
* Payments
* Batches
* Notifications
* Analytics
It replaces all manual tracking (diaries, WhatsApp groups, Excel sheets) with a single, powerful, role-based web dashboard.

🔐 2. Role-Based Access Control (RBAC)
The system uses RBAC to enforce strict permissions across 3 login types:
1. Admin (Founder)
* Full system access
* User management
* Payments & Razorpay
* Analytics & reports
* Approvals
* Batch management
2. Coaches
* Login to take attendance
* View assigned batches
* Submit attendance
* View student details
3. Parents
* Login to track child attendance
* View reports & performance
* Payment history
* Renewal reminders

RBAC Permission Matrix
Feature	Admin	Coach	Parent
Login	✔	✔	✔
View Dashboard	✔	✔ (limited)	✔ (child view)
Manage Coaches	✔	❌	❌
Manage Students	✔	Limited view	Child only
Take Attendance	❌	✔	❌
Approve Attendance	✔	❌	❌
View Attendance Reports	✔	✔ (own batch)	✔ (child)
Manage Batches	✔	❌	❌
Payments (Add/View)	✔	❌	❌
Razorpay Payment	✔	❌	✔ (renewal)
Notifications	✔	❌	Receive only
🏛️ 3. 3-Tier Architecture
Your system follows a clean, enterprise-grade three-tier architecture:
￼
￼

Tier 1 — Presentation Layer (Next.js)
* React + Next.js pages
* Role-based routing
* Responsive dashboards
* API communication via REST
* Razorpay payment UI
* Dark premium fitness UI

Tier 2 — Application Layer (FastAPI Services)
Backend provides:
* Auth service with JWT
* Attendance service
* Student & coach service
* RBAC middleware
* Payment service (Razorpay)
* Notification service
* Analytics service
* Parent portal API

Tier 3 — Data Layer (PostgreSQL)
A relational DB storing:
* Users & roles
* Students & parents
* Coaches
* Batches
* Attendance
* Payments
* Analytics cache
* Notifications

🏗️ 4. System Modules
A. Authentication Service
* JWT-based
* Role stored in token
* Refresh tokens
* Secure session handling
* RBAC enforced on every protected endpoint

B. Users Module
* Manage admin, coaches, parents
* Optional email/phone login
* Password hashing
* Forgot password

C. Student Module
* CRUD
* Assign batch
* Assign coach
* Parent linking
* Membership dates
* Status: active/expired

D. Coach Module
* CRUD
* Assign batches
* Track performance
* Attendance submission

E. Batch Module
* Create/edit batches
* Link coaches
* Link students
* Batch strength analytics

F. Attendance Module
* Batch-wise attendance
* Submitted by coach
* Approved by admin
* Daily/weekly/monthly analytics
* Export to Excel

G. Payment Module
* Razorpay integration
* Plans (1 month, 3 months, 6 months)
* Webhooks for payment success
* Payment history
* Renewal tracking

H. Parent Portal
* Child attendance
* Payment history
* Renewal due date
* Notifications

I. Notifications Module
Future-ready for WhatsApp API:
* Payment reminder
* Expiry warning
* Attendance low alerts
* Parent alerts

J. Analytics Module
Admin sees:
* Total students
* Active vs expired membership
* Attendance trend
* Revenue
* Coach performance
* Batch efficiency
￼
￼

🗄️ 5. Database Schema (PostgreSQL)
Core Tables
* users
* roles
* coaches
* parents
* students
* batches
* batch_students
* attendance
* payments
* notifications

SQL Schema


CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20),
    password_hash TEXT,
    role_id INT REFERENCES roles(id),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE coaches (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id),
    specialization VARCHAR(100),
    joining_date DATE,
    status VARCHAR(20)
);

CREATE TABLE parents (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id)
);

CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    age INT,
    gender VARCHAR(20),
    parent_id INT REFERENCES parents(id),
    coach_id INT REFERENCES coaches(id),
    membership_start DATE,
    membership_end DATE,
    status VARCHAR(20)
);

CREATE TABLE batches (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    coach_id INT REFERENCES coaches(id)
);

CREATE TABLE batch_students (
    id SERIAL PRIMARY KEY,
    batch_id INT REFERENCES batches(id),
    student_id INT REFERENCES students(id)
);

CREATE TABLE attendance (
    id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(id),
    coach_id INT REFERENCES coaches(id),
    batch_id INT REFERENCES batches(id),
    date DATE,
    present BOOLEAN
);

CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    student_id INT REFERENCES students(id),
    amount DECIMAL(10,2),
    mode VARCHAR(20),
    razorpay_payment_id TEXT,
    date DATE,
    note TEXT
);


🔌 6. API Layer (FastAPI) — Endpoint Overview
Authentication


POST /auth/login
POST /auth/register
POST /auth/refresh

Users & Roles


GET /users
POST /users
PUT /users/{id}
DELETE /users/{id}

Coaches


GET /coaches
POST /coaches
GET /coaches/{id}
PUT /coaches/{id}
DELETE /coaches/{id}

Students


GET /students
POST /students
PUT /students/{id}
DELETE /students/{id}
PUT /students/{id}/assign-batch

Attendance


POST /attendance/mark
GET /attendance/batch/{batch_id}/date/{date}
GET /attendance/student/{id}

Batches


GET /batches
POST /batches
PUT /batches/{id}
DELETE /batches/{id}

Payments


POST /payments/create-order
POST /payments/webhook
GET /payments/student/{id}

Analytics


GET /analytics/attendance
GET /analytics/revenue
GET /analytics/coach-performance


🎨 7. Design System (UI/UX)
Theme
* Dark premium fitness
* Neon green + neon cyan highlights
* High contrast dashboards
Fonts
* Poppins or Inter
* Bold headings
* Clean body text
UI Components
* Cards
* Tables
* Filters
* Batch selector
* Attendance check list
* Heatmaps (attendance calendar)

🚀 8. Deployment Strategy
Frontend
* Deploy Next.js to Vercel
Backend
* Deploy FastAPI to Railway / Render / AWS
Database
* PostgreSQL on:
    * Supabase
    * Railway
    * Neon
CDN + Storage (Optional)
* Supabase storage
* AWS S3

🧪 9. Testing Strategy
* Unit tests (pytest)
* API tests
* Frontend UI tests (Playwright)
* Integration tests
* Load testing (Locust)

🔄 10. Scalability & Future Enhancements
* WhatsApp API reminders
* AI-based performance insights
* Multi-branch support
* Mobile app companion
* Automated attendance via QR

🏁 11. Final Summary
Impact Academy WebApp is a complete, scalable, role-based fitness academy management system featuring:
* RBAC
* 3-tier architecture
* Next.js + FastAPI + Postgres
* Payments via Razorpay
* Coach + Parent + Admin portals
* Analytics dashboards
* Attendance management
* Batch management
* Parent monitoring portal
