# Impact Academy — Implementation Plan

## Sprint Plan

### Sprint 1: Foundation (Core Auth + Database)
| Task | Details | Priority |
|------|---------|----------|
| PostgreSQL Schema V2 | Enhanced schema with edge-case fixes (enrollment dates, idempotency keys, constraints) | P0 |
| Alembic Migrations | Initial migration + seed data (roles, admin user) | P0 |
| SQLAlchemy ORM Models | All 10+ tables mapped with relationships | P0 |
| JWT Auth Service | Login, register, refresh, password hashing (bcrypt) | P0 |
| RBAC Middleware | `RoleChecker` dependency + object-level ownership checks | P0 |
| Database Session Management | Async SQLAlchemy with connection pooling | P0 |
| CORS + Security Headers | Production-grade middleware | P1 |

### Sprint 2: Business Logic Modules
| Task | Details | Priority |
|------|---------|----------|
| Student CRUD + Batch Assignment | Including batch transfer logic with history | P0 |
| Coach CRUD + Batch Linkage | Coach profile, specialization, status management | P0 |
| Batch Management | Create, assign coaches, enroll/remove students | P0 |
| Attendance Service | Mark (coach), approve (admin), reports, duplicate prevention | P0 |
| Razorpay Integration | Order creation, webhook handler, signature verification, idempotent payment recording | P0 |
| Parent Portal API | Child attendance, payment history, renewal status | P1 |
| Analytics Service | Revenue, attendance trends, coach performance, batch efficiency | P1 |
| Notification Service | DB-backed notifications, read/unread, parent alerts | P2 |

### Sprint 3: Frontend + Integration
| Task | Details | Priority |
|------|---------|----------|
| Next.js Project Setup | App Router, Tailwind dark theme, Inter/Poppins fonts | P0 |
| Auth Pages | Login, Register, Forgot Password | P0 |
| Admin Dashboard | Full analytics, student/coach/batch management, payments | P0 |
| Coach Dashboard | Attendance marking, batch view, student list | P0 |
| Parent Dashboard | Child tracking, payment history, renewal | P0 |
| Razorpay Checkout UI | Payment modal, plan selection, success/failure handling | P0 |
| Role-Based Routing | Middleware-based redirects, protected routes | P0 |
| Responsive Design | Mobile-first, tablet-friendly | P1 |

---

## Folder Structure

### Backend (`/backend`)

```
backend/
├── alembic/                          # Database migrations
│   ├── versions/                     # Migration files
│   ├── env.py                        # Alembic environment config
│   └── alembic.ini                   # Alembic settings
├── app/
│   ├── __init__.py
│   ├── main.py                       # FastAPI app factory, CORS, lifespan
│   ├── config.py                     # Settings (Pydantic BaseSettings)
│   ├── database.py                   # SQLAlchemy engine, session factory
│   │
│   ├── models/                       # SQLAlchemy ORM models
│   │   ├── __init__.py
│   │   ├── user.py                   # User + Role models
│   │   ├── coach.py                  # Coach model
│   │   ├── parent.py                 # Parent model
│   │   ├── student.py                # Student model
│   │   ├── batch.py                  # Batch + BatchStudent models
│   │   ├── attendance.py             # Attendance model
│   │   ├── payment.py                # Payment model
│   │   └── notification.py           # Notification model
│   │
│   ├── schemas/                      # Pydantic request/response schemas
│   │   ├── __init__.py
│   │   ├── auth.py                   # LoginRequest, TokenResponse, etc.
│   │   ├── user.py                   # UserCreate, UserResponse, etc.
│   │   ├── coach.py
│   │   ├── student.py
│   │   ├── batch.py
│   │   ├── attendance.py
│   │   ├── payment.py
│   │   └── analytics.py
│   │
│   ├── api/                          # Route handlers (thin controllers)
│   │   ├── __init__.py
│   │   ├── auth.py                   # /auth/* routes
│   │   ├── users.py                  # /users/* routes
│   │   ├── coaches.py                # /coaches/* routes
│   │   ├── students.py               # /students/* routes
│   │   ├── batches.py                # /batches/* routes
│   │   ├── attendance.py             # /attendance/* routes
│   │   ├── payments.py               # /payments/* routes
│   │   ├── analytics.py              # /analytics/* routes
│   │   └── notifications.py          # /notifications/* routes
│   │
│   ├── services/                     # Business logic (no HTTP concerns)
│   │   ├── __init__.py
│   │   ├── auth_service.py           # JWT creation, verification, password hashing
│   │   ├── user_service.py           # User CRUD operations
│   │   ├── coach_service.py          # Coach management
│   │   ├── student_service.py        # Student CRUD + batch assignments
│   │   ├── batch_service.py          # Batch CRUD + enrollment
│   │   ├── attendance_service.py     # Mark, approve, analytics
│   │   ├── payment_service.py        # Razorpay order creation, webhook processing
│   │   ├── analytics_service.py      # Aggregation queries
│   │   └── notification_service.py   # Create, fetch, mark-read
│   │
│   ├── middleware/                    # Custom middleware
│   │   ├── __init__.py
│   │   ├── auth.py                   # JWT decode, get_current_user dependency
│   │   └── rbac.py                   # RoleChecker class (dependency injection)
│   │
│   └── utils/                        # Shared utilities
│       ├── __init__.py
│       ├── security.py               # Password hashing, JWT encode/decode
│       ├── razorpay_client.py        # Razorpay SDK wrapper
│       └── exceptions.py             # Custom exception classes
│
├── tests/                            # pytest test suite
│   ├── conftest.py                   # Fixtures (test DB, client, auth tokens)
│   ├── test_auth.py
│   ├── test_students.py
│   ├── test_attendance.py
│   └── test_payments.py
│
├── requirements.txt
├── .env.example
└── Dockerfile
```

### Frontend (`/frontend`)

```
frontend/
├── public/
│   ├── favicon.ico
│   └── assets/                       # Static images, logos
│
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # Root layout (fonts, theme provider)
│   │   ├── page.tsx                  # Landing page
│   │   ├── globals.css               # Global styles + Tailwind
│   │   │
│   │   ├── (auth)/                   # Auth route group
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   └── forgot-password/page.tsx
│   │   │
│   │   ├── (dashboard)/              # Protected dashboard group
│   │   │   ├── layout.tsx            # Dashboard shell (sidebar, topbar)
│   │   │   ├── admin/                # Admin-only pages
│   │   │   │   ├── page.tsx          # Admin dashboard home
│   │   │   │   ├── students/page.tsx
│   │   │   │   ├── coaches/page.tsx
│   │   │   │   ├── batches/page.tsx
│   │   │   │   ├── attendance/page.tsx
│   │   │   │   ├── payments/page.tsx
│   │   │   │   └── analytics/page.tsx
│   │   │   │
│   │   │   ├── coach/                # Coach-only pages
│   │   │   │   ├── page.tsx          # Coach dashboard home
│   │   │   │   ├── attendance/page.tsx
│   │   │   │   └── batches/page.tsx
│   │   │   │
│   │   │   └── parent/               # Parent-only pages
│   │   │       ├── page.tsx          # Parent dashboard home
│   │   │       ├── attendance/page.tsx
│   │   │       └── payments/page.tsx
│   │   │
│   │   └── api/                      # Next.js API routes (if needed for BFF)
│   │
│   ├── components/                   # Reusable UI components
│   │   ├── ui/                       # Primitives (Button, Card, Input, Modal, Table)
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── Table.tsx
│   │   │   ├── Badge.tsx
│   │   │   ├── Select.tsx
│   │   │   └── Loader.tsx
│   │   │
│   │   ├── layout/                   # Layout components
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Topbar.tsx
│   │   │   └── DashboardShell.tsx
│   │   │
│   │   ├── attendance/               # Attendance-specific components
│   │   │   ├── AttendanceGrid.tsx
│   │   │   ├── AttendanceHeatmap.tsx
│   │   │   └── MarkAttendanceForm.tsx
│   │   │
│   │   ├── payments/                 # Payment-specific components
│   │   │   ├── RazorpayCheckout.tsx
│   │   │   ├── PaymentHistory.tsx
│   │   │   └── PlanSelector.tsx
│   │   │
│   │   └── analytics/               # Analytics charts
│   │       ├── RevenueChart.tsx
│   │       ├── AttendanceTrend.tsx
│   │       └── BatchEfficiency.tsx
│   │
│   ├── lib/                          # Utilities and shared logic
│   │   ├── api.ts                    # Axios/fetch wrapper with token injection
│   │   ├── auth.ts                   # Token storage, refresh logic
│   │   ├── constants.ts              # API base URL, role enums
│   │   └── utils.ts                  # Date formatting, helpers
│   │
│   ├── hooks/                        # Custom React hooks
│   │   ├── useAuth.ts                # Auth state, login/logout
│   │   ├── useStudents.ts
│   │   ├── useAttendance.ts
│   │   └── usePayments.ts
│   │
│   ├── context/                      # React context providers
│   │   ├── AuthContext.tsx            # Auth state management
│   │   └── ThemeContext.tsx           # Dark mode (always dark by default)
│   │
│   └── types/                        # TypeScript interfaces
│       ├── auth.ts
│       ├── user.ts
│       ├── student.ts
│       ├── coach.ts
│       ├── batch.ts
│       ├── attendance.ts
│       └── payment.ts
│
├── tailwind.config.ts                # Custom dark theme + neon colors
├── next.config.js
├── tsconfig.json
├── package.json
├── .env.local.example
└── Dockerfile
```

---

## Enhanced Database Schema (V2)

Changes from the README's original SQL to handle identified edge cases:

```sql
-- V2 SCHEMA WITH EDGE-CASE FIXES

CREATE TYPE user_status AS ENUM ('active', 'inactive', 'suspended');
CREATE TYPE student_status AS ENUM ('active', 'expired', 'pending_renewal');
CREATE TYPE payment_status AS ENUM ('created', 'captured', 'failed', 'refunded');
CREATE TYPE attendance_status AS ENUM ('submitted', 'approved', 'rejected');

-- Roles table (unchanged)
CREATE TABLE roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL
);

-- Users table (enhanced)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password_hash TEXT NOT NULL,
    role_id INT NOT NULL REFERENCES roles(id),
    status user_status DEFAULT 'active',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Coaches table (enhanced)
CREATE TABLE coaches (
    id SERIAL PRIMARY KEY,
    user_id INT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    specialization VARCHAR(100),
    joining_date DATE DEFAULT CURRENT_DATE,
    status VARCHAR(20) DEFAULT 'active'
);

-- Parents table (unchanged)
CREATE TABLE parents (
    id SERIAL PRIMARY KEY,
    user_id INT UNIQUE NOT NULL REFERENCES users(id) ON DELETE CASCADE
);

-- Students table (enhanced with membership tracking)
CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    age INT CHECK (age > 0 AND age < 100),
    gender VARCHAR(20),
    parent_id INT REFERENCES parents(id) ON DELETE SET NULL,
    coach_id INT REFERENCES coaches(id) ON DELETE SET NULL,
    membership_start DATE,
    membership_end DATE,
    status student_status DEFAULT 'active',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Batches table (enhanced)
CREATE TABLE batches (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    coach_id INT REFERENCES coaches(id) ON DELETE SET NULL,
    schedule VARCHAR(255),          -- e.g., "Mon/Wed/Fri 6:00-7:00 AM"
    max_capacity INT DEFAULT 30,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Batch Students (CRITICAL FIX: enrollment tracking for transfers)
CREATE TABLE batch_students (
    id SERIAL PRIMARY KEY,
    batch_id INT NOT NULL REFERENCES batches(id) ON DELETE CASCADE,
    student_id INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    enrolled_at TIMESTAMP DEFAULT NOW(),
    left_at TIMESTAMP,              -- NULL = currently enrolled
    UNIQUE(batch_id, student_id, enrolled_at)  -- Allow re-enrollment
);

-- Attendance (CRITICAL FIX: unique constraint + approval workflow)
CREATE TABLE attendance (
    id SERIAL PRIMARY KEY,
    student_id INT NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    coach_id INT NOT NULL REFERENCES coaches(id),
    batch_id INT NOT NULL REFERENCES batches(id),
    date DATE NOT NULL,
    present BOOLEAN NOT NULL,
    status attendance_status DEFAULT 'submitted',
    approved_by INT REFERENCES users(id),
    approved_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(student_id, batch_id, date)  -- Prevent duplicate attendance
);

-- Payments (CRITICAL FIX: idempotency + status tracking)
CREATE TABLE payments (
    id SERIAL PRIMARY KEY,
    student_id INT NOT NULL REFERENCES students(id),
    amount DECIMAL(10,2) NOT NULL CHECK (amount > 0),
    currency VARCHAR(3) DEFAULT 'INR',
    mode VARCHAR(20),                      -- 'online', 'cash', 'upi'
    plan_duration_months INT,              -- 1, 3, 6, 12
    razorpay_order_id TEXT UNIQUE,         -- Idempotency key
    razorpay_payment_id TEXT UNIQUE,       -- Idempotency key
    razorpay_signature TEXT,               -- For verification
    status payment_status DEFAULT 'created',
    paid_at TIMESTAMP,
    note TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Notifications (new table)
CREATE TABLE notifications (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50),                      -- 'payment_reminder', 'attendance_alert', etc.
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);

-- INDEXES for performance
CREATE INDEX idx_attendance_date ON attendance(date);
CREATE INDEX idx_attendance_student ON attendance(student_id);
CREATE INDEX idx_attendance_batch_date ON attendance(batch_id, date);
CREATE INDEX idx_payments_student ON payments(student_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_batch_students_active ON batch_students(batch_id) WHERE left_at IS NULL;
CREATE INDEX idx_students_status ON students(status);
CREATE INDEX idx_notifications_user_unread ON notifications(user_id) WHERE is_read = FALSE;

-- SEED DATA
INSERT INTO roles (name) VALUES ('admin'), ('coach'), ('parent');
```

---

## RBAC Architecture (Detailed)

### Three Levels of Authorization

```
Level 1: Authentication     → "Are you logged in?"     → JWT validation
Level 2: Role Authorization → "Are you allowed here?"  → Role-based route guard
Level 3: Data Authorization → "Is this YOUR data?"     → Object ownership check
```

### FastAPI Dependency Injection Chain

```python
# The resolution chain for a Coach hitting /attendance/mark:
#
# 1. oauth2_scheme extracts the Bearer token from the header
# 2. get_current_user decodes JWT, fetches User from DB
# 3. RoleChecker(["coach"]) verifies user.role.name == "coach"
# 4. Route handler performs object-level check (coach owns this batch)
#
# FastAPI resolves this AUTOMATICALLY via Depends():
#
# mark_attendance(user=Depends(RoleChecker(["coach"])))
#    └── RoleChecker.__call__(user=Depends(get_current_user))
#          └── get_current_user(token=Depends(oauth2_scheme))
#                └── oauth2_scheme extracts "Bearer <token>"
```

### Permission Matrix (Enforced in Code)

| Endpoint | Admin | Coach | Parent | Object Check |
|----------|-------|-------|--------|-------------|
| `POST /attendance/mark` | ❌ | ✅ | ❌ | Coach must own the batch |
| `GET /attendance/student/{id}` | ✅ | ✅ (own batch) | ✅ (own child) | Scoped by role |
| `POST /payments/create-order` | ✅ | ❌ | ✅ | Parent verified as student's parent |
| `POST /payments/webhook` | 🔓 No auth | 🔓 No auth | 🔓 No auth | Razorpay signature check |
| `GET /analytics/*` | ✅ | ❌ | ❌ | None (admin-only data) |
| `GET /students` | ✅ (all) | ✅ (own batch) | ✅ (own children) | Filtered by role |

---

## Razorpay Webhook — Implementation Spec

### Webhook Endpoint Requirements

1. **No JWT Auth** — Razorpay calls this server-to-server
2. **Raw body access** — Must read the raw request body for HMAC verification (not the parsed JSON)
3. **Signature verification** — `HMAC-SHA256(raw_body, webhook_secret)` must match `X-Razorpay-Signature` header
4. **Idempotent processing** — Check if `razorpay_payment_id` already exists before inserting
5. **Side effects on success:**
   - Insert payment record with `status = 'captured'`
   - Extend student's `membership_end` by `plan_duration_months`
   - Update student's `status` to `'active'`
   - Create a notification for the parent

### Webhook Event Flow (Pseudocode)

```
RECEIVE webhook POST:
  1. Read raw body bytes
  2. Compute HMAC-SHA256(raw_body, RAZORPAY_WEBHOOK_SECRET)
  3. Compare with X-Razorpay-Signature header
  4. IF mismatch → return 401
  5. Parse JSON body
  6. IF event != "payment.captured" → return 200 (ignore other events)
  7. Extract razorpay_payment_id, razorpay_order_id
  8. IF payment with this razorpay_payment_id already exists → return 200 (idempotent)
  9. Find the order by razorpay_order_id
  10. Update payment record: status='captured', paid_at=NOW()
  11. Find student linked to this payment
  12. Extend membership_end by plan_duration_months
  13. Set student.status = 'active'
  14. Create notification for parent
  15. Return 200
```

---

## Tailwind Theme Configuration

```js
// tailwind.config.ts — Key customizations
{
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Core brand
        'neon-green': '#39FF14',
        'neon-cyan': '#00F5FF',
        // Surfaces
        'dark-900': '#0A0A0F',     // Page background
        'dark-800': '#12121A',     // Card background
        'dark-700': '#1A1A2E',     // Elevated surfaces
        'dark-600': '#252540',     // Borders, dividers
        // Semantic
        'success': '#22C55E',
        'warning': '#F59E0B',
        'danger': '#EF4444',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.3s ease-out',
        'fade-in': 'fadeIn 0.5s ease-out',
      },
    },
  },
}
```
