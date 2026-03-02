# Impact Academy — System Boot Guide

## Prerequisites

- **Python 3.11+** (for `|` union types)
- **PostgreSQL 15+** (running locally or via Docker)
- **Node.js 18+** & npm (for the frontend)
- **Razorpay Test Account** (for payment testing)

---

## 🗄️ Step 1: Database Setup

### Option A: Local PostgreSQL
```bash
# Create the database
createdb impact_academy

# Or via psql
psql -U postgres -c "CREATE DATABASE impact_academy;"
```

### Option B: Docker
```bash
docker run -d \
  --name impact_academy_db \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=impact_academy \
  -p 5432:5432 \
  postgres:15-alpine
```

---

## ⚙️ Step 2: Backend Setup

```bash
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # macOS/Linux
# venv\Scripts\activate   # Windows

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your actual database URL, JWT secret, and Razorpay keys

# Run database migrations
alembic upgrade head

# Seed initial data (roles)
python -c "
import asyncio
from app.database import async_session_factory
from app.models.user import Role

async def seed():
    async with async_session_factory() as session:
        for name in ['admin', 'coach', 'parent']:
            session.add(Role(name=name))
        await session.commit()
        print('✅ Roles seeded: admin, coach, parent')

asyncio.run(seed())
"

# Start the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Verify:** Open `http://localhost:8000/docs` — you should see the Swagger UI.

---

## 🎨 Step 3: Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment
cp .env.local.example .env.local
# Edit with your backend URL and Razorpay key

# Start development server
npm run dev
```

**Verify:** Open `http://localhost:3000` — you should see the landing page.

---

## 🔗 Step 4: Integration Testing

### Test Auth Flow
```bash
# Register an admin
curl -X POST http://localhost:8000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@impactacademy.com",
    "password": "SecurePass123!",
    "role": "admin"
  }'

# Login
curl -X POST http://localhost:8000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@impactacademy.com",
    "password": "SecurePass123!"
  }'
```

### Test RBAC
```bash
# Try accessing admin-only endpoint with a coach token (should return 403)
curl -X POST http://localhost:8000/api/v1/attendance/approve \
  -H "Authorization: Bearer <coach_token>" \
  -H "Content-Type: application/json" \
  -d '{"batch_id": 1, "date": "2026-02-24", "approved": true}'
# Expected: 403 Forbidden — "Role 'coach' is not authorized for this action."
```

---

## 🏗️ Step 5: Razorpay Webhook Setup (Development)

For local development, use [ngrok](https://ngrok.com) to expose your webhook:

```bash
# Start ngrok tunnel
ngrok http 8000

# Copy the HTTPS URL (e.g., https://abc123.ngrok.io)
# In Razorpay Dashboard > Settings > Webhooks:
#   URL: https://abc123.ngrok.io/api/v1/payments/webhook
#   Events: payment.captured
#   Secret: (copy this to your .env RAZORPAY_WEBHOOK_SECRET)
```

---

## 📁 Project Structure Summary

```
Impact_Academy/
├── backend/                    # FastAPI (Python)
│   ├── app/
│   │   ├── main.py            # App factory
│   │   ├── config.py          # Pydantic settings
│   │   ├── database.py        # Async SQLAlchemy
│   │   ├── models/            # ORM models (10 tables)
│   │   ├── schemas/           # Pydantic request/response
│   │   ├── api/               # Route handlers (thin)
│   │   ├── services/          # Business logic (thick)
│   │   ├── middleware/        # Auth + RBAC
│   │   └── utils/             # Security, Razorpay, exceptions
│   ├── alembic/               # Migrations
│   ├── tests/                 # pytest suite
│   └── requirements.txt
│
├── frontend/                   # Next.js (TypeScript)
│   ├── src/
│   │   ├── app/               # App Router pages
│   │   ├── components/        # UI + feature components
│   │   ├── lib/               # API client, auth, utils
│   │   ├── hooks/             # Custom React hooks
│   │   ├── context/           # Auth + Theme providers
│   │   └── types/             # TypeScript interfaces
│   └── tailwind.config.ts
│
├── IMPLEMENTATION_PLAN.md      # This document
├── SYSTEM_BOOT.md             # Setup guide
└── README.md                  # Project overview
```
