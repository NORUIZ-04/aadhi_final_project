# Smart Centralized Event Management System

## Table of Contents

- [Project Overview](#project-overview)
- [Purpose](#purpose)
- [Business Goal](#business-goal)
- [Technical Goal](#technical-goal)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Complete Project Structure](#complete-project-structure)
- [Folder and File Explanation](#folder-and-file-explanation)
- [Frontend Architecture](#frontend-architecture)
- [Backend Architecture](#backend-architecture)
- [API Documentation](#api-documentation)
- [Database Design](#database-design)
- [Request Flow](#request-flow)
- [Authentication Flow](#authentication-flow)
- [Data Flow](#data-flow)
- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Local Development](#local-development)
- [Build Process](#build-process)
- [Deployment](#deployment)
- [Security](#security)
- [Error Handling](#error-handling)
- [Logging](#logging)
- [Performance Optimization](#performance-optimization)
- [Testing](#testing)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)
- [Acknowledgements](#acknowledgements)
- [Conclusion](#conclusion)

## Project Overview

The Smart Centralized Event Management System is a full-stack event administration product designed to manage events end-to-end. It provides:

- event creation and lifecycle management
- attendee registration and payment workflow
- QR-based entry and food access verification
- real-time dashboard metrics and scan history
- participant self-service registration and ticketing
- feedback collection and advanced ranking analytics
- chatbot-based event assistance

The system is built with a FastAPI backend and a Vite/React frontend.

## Purpose

This repository provides a unified event management experience across administrative, staff and participant modes. It centralizes ticketing, payment, scanning, food plan control, and feedback in one extensible architecture.

## Business Goal

Enable event organizers to operate large or multi-track events with:

- secure attendee lifecycle management
- automated event staff onboarding
- real-time scan and revenue visibility
- optimized participant experience
- traceable feedback and analytics

## Technical Goal

Deliver a maintainable, modular, and extensible platform using modern Python and React standards by implementing:

- role-based JWT authentication
- layered API routing with FastAPI
- SQLAlchemy data persistence and relationships
- modular React page and component architecture
- QR token generation and validation
- WebSocket updates for live dashboards
- decoupled service utilities for PDF, payment, and chat

## Features

- Admin event creation, editing, archival and staff management
- Sub-event and food-plan management for complex schedules
- Participant registration with sub-event selection and food add-ons
- Token-based payment and mock verification for environment flexibility
- QR generation for main event entry and food access
- PDF ticket generation with embedded QR codes
- Scanner endpoints for event staff and scanners with rate limiting
- Feedback submission and advanced event ranking
- Chatbot endpoint for event discovery and participant assistance
- Admin dashboard metrics and exportable CSVs
- WebSocket-based broadcast updates for payment and dashboard

## Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React 19, Vite | UI routing, page rendering, interactive dashboards |
| State and Services | Axios | HTTP client with token interceptors |
| Backend | FastAPI | REST and WebSocket API server |
| Auth | Python-JOSE, Passlib, OAuth2PasswordBearer | JWT token handling and password hashing |
| Database | SQLAlchemy ORM | Data modeling and persistence |
| Data Store | PostgreSQL / any SQL DB via DATABASE_URL | Primary application database |
| Payment | Razorpay client + mock order endpoints | Payment orchestration |
| PDF | ReportLab, qrcode | Ticket generation and QR image rendering |
| Chatbot | Ollama integration | Conversational event assistant |
| Rate Limiting | slowapi | Protect scan verification endpoint |

## System Architecture

```mermaid
flowchart LR
  Browser[Browser / React Frontend]
  API[FastAPI Backend]
  DB[(SQL Database)]
  Static[Static File Server]
  WebSocket[WebSocket Manager]
  Payment[Payment Gateway / Razorpay]
  Chatbot[Chatbot Engine / Ollama]

  Browser -->|HTTP JSON / OAuth2| API
  API -->|ORM SQL| DB
  API -->|Serve banners| Static
  API -->|JWT Tokens| Browser
  API -->|WebSocket JSON| WebSocket
  API -->|Payment orchestration| Payment
  API -->|Chat queries| Chatbot
  Browser -->|WebSocket| WebSocket
```

The architecture separates concerns into frontend presentation, backend API logic, persistent storage, and external services.

## Complete Project Structure

```
project-root/
│
├── README.md
├── .gitignore
├── clean_structure.txt
├── commands.txt
├── structure.txt
│
├── backend/
│   ├── alembic.ini
│   ├── dust.py
│   ├── requirements.txt
│   ├── test_db.py
│   ├── app/
│   │   ├── __init__.py
│   │   ├── config.py
│   │   ├── database.py
│   │   ├── main.py
│   │   ├── auth/
│   │   │   └── security.py
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── event.py
│   │   │   ├── feedback.py
│   │   │   ├── food_plan.py
│   │   │   ├── registration.py
│   │   │   ├── scan_log.py
│   │   │   ├── sub_event.py
│   │   │   └── user.py
│   │   ├── routers/
│   │   │   ├── admin.py
│   │   │   ├── auth.py
│   │   │   ├── chatbot.py
│   │   │   ├── dashboard.py
│   │   │   ├── event.py
│   │   │   ├── feedback.py
│   │   │   ├── food_plan.py
│   │   │   ├── payment.py
│   │   │   ├── qr.py
│   │   │   ├── registration.py
│   │   │   ├── sub_event.py
│   │   │   ├── ticket.py
│   │   │   ├── verification.py
│   │   │   └── ws_dashboard.py
│   │   ├── schemas/
│   │   │   ├── event.py
│   │   │   ├── feedback.py
│   │   │   ├── food_plan.py
│   │   │   ├── registration.py
│   │   │   ├── sub_event.py
│   │   │   └── user.py
│   │   ├── services/
│   │   │   ├── payment_service.py
│   │   │   ├── pdf_service.py
│   │   │   └── qr_service.py
│   │   └── websocket/
│   │       └── manager.py
│
├── frontend/
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   ├── vite.config.js
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── main.jsx
│   │   ├── assets/
│   │   │   └── react.svg
│   │   ├── components/
│   │   │   ├── AdminNavbar.jsx
│   │   │   ├── CreateEventForm.jsx
n│   │   │   ├── EventChatbot.jsx
│   │   │   ├── FoodPlanManager.jsx
│   │   │   ├── Layout.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── SubEventManager.jsx
│   │   ├── pages/
│   │   │   ├── AdminFeedback.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── EventAnalytics.jsx
│   │   │   ├── EventDashboard.jsx
│   │   │   ├── EventOverview.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── ManageEvents.jsx
│   │   │   ├── ParticipantEvents.jsx
│   │   │   ├── Payment.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ScanHistory.jsx
│   │   │   ├── Scanner.jsx
│   │   │   └── ScannerPage.jsx
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── auth.js
│   │   └── styles/
│   │       ├── adminFeedback.css
│   │       ├── adminNavbar.css
│   │       ├── auth.css
│   │       ├── chatbot.css
│   │       ├── dashboard.css
│   │       ├── eventDashboard.css
│   │       ├── global.css
│   │       ├── home.css
│   │       ├── layout.css
n│   │       ├── manage.css
│   │       ├── participant.css
│   │       ├── payment.css
│   │       ├── scanHistory.css
│   │       └── scanner.css
```

## Folder and File Explanation

### Root

- `README.md` — Central documentation for repository architecture, installation and usage.
- `.gitignore` — Ignore rules for Python, Node, environment files and IDE folders.
- `clean_structure.txt`, `commands.txt`, `structure.txt` — repository metadata and structure snapshots.

### Backend

- `backend/requirements.txt` — Python dependencies for FastAPI, SQLAlchemy, PDF generation, payment integration, and machine learning utilities.
- `backend/alembic.ini` — migration configuration for future database versioning.
- `backend/dust.py` — helper script to seed an admin account.
- `backend/test_db.py` — helper script for resetting or validating database credentials.

#### `backend/app/`

- `config.py` — environment-backed application settings loader.
- `database.py` — SQLAlchemy engine, session factory, and base model.
- `main.py` — FastAPI application bootstrap, CORS, middleware, routers, and static mount.

##### `backend/app/auth/`

- `security.py` — JWT generation, password hashing, user retrieval, and role enforcement utilities.

##### `backend/app/models/`

- `event.py` — Main event entity and relationships.
- `sub_event.py` — Child event sessions with timing, capacity, and pricing.
- `food_plan.py` — Food add-on items and reuse limits.
- `user.py` — User identity, roles, and event staff assignment.
- `registration.py` — Attendee registration, pricing, QR storage, and join tables for sub-events and food plans.
- `scan_log.py` — Audit trail for all QR scans.
- `feedback.py` — Review capture and rating storage.

##### `backend/app/schemas/`

- `user.py` — user registration, login, response, and token schema definitions.
- `event.py` — create/update/response models for main events.
- `sub_event.py` — create/update/response models for sessions.
- `food_plan.py` — create/update/response models for food plans.
- `registration.py` — registration request and response payloads.
- `feedback.py` — feedback request and response models.

##### `backend/app/routers/`

- `auth.py` — user registration and JWT login.
- `event.py` — event CRUD, archive, event staff auto-creation, and banner upload.
- `sub_event.py` — event session lifecycle management.
- `registration.py` — participant checkouts and registration creation.
- `payment.py` — order creation, payment verification, and webhook-style mock success.
- `qr.py` — QR token generation for event and food access.
- `ticket.py` — PDF ticket generation and download.
- `feedback.py` — user feedback submission, admin retrieval, deletion, and advanced ranking analytics.
- `dashboard.py` — admin dashboards and sub-event analytics.
- `verification.py` — scan verification with role-based access, QR decoding, history export, and rate limiting.
- `admin.py` — administrative registration administration and payment status updates.
- `chatbot.py` — conversational event discovery and memory-based assistant.
- `ws_dashboard.py` — live WebSocket endpoint for dashboard broadcasts.

##### `backend/app/services/`

- `payment_service.py` — Razorpay client wrapper and verification helper.
- `pdf_service.py` — ticket generation using ReportLab and QR code rendering.
- `qr_service.py` — encoded JWT QR token generator for event and food access.

##### `backend/app/websocket/`

- `manager.py` — WebSocket connection manager for broadcast notifications.

### Frontend

- `frontend/package.json` — React, Vite, Axios, routing, charting and build scripts.
- `frontend/vite.config.js` — Vite project configuration.
- `frontend/index.html` — application HTML shell.
- `frontend/.gitignore` — frontend-specific ignored artifacts.

#### `frontend/src/`

- `main.jsx` — application entry point mounting React.
- `App.jsx` — router definitions and protected route logic based on localStorage role.
- `App.css`, `index.css` — global styling and resets.

##### `frontend/src/services/`

- `api.js` — Axios instance configured with backend base URL and auth interceptor.
- `auth.js` — browser authentication helpers for token and role storage.

##### `frontend/src/components/`

- `AdminNavbar.jsx` — top navigation for admin pages.
- `Layout.jsx` — page layout wrapper and navigation.
- `ProtectedRoute.jsx` — route guard fallback component.
- `CreateEventForm.jsx` — admin event creation form.
- `SubEventManager.jsx` — sub-event creation and editing flows.
- `FoodPlanManager.jsx` — food plan CRUD UI.
- `EventChatbot.jsx` — chat assistant UI component.

##### `frontend/src/pages/`

- `Home.jsx` — landing page with interactive visuals and navigation.
- `Login.jsx` — user login form with role-based redirects.
- `Register.jsx` — participant registration flow.
- `Dashboard.jsx` — admin performance dashboards and metrics.
- `ManageEvents.jsx` — admin event list and management interface.
- `ParticipantEvents.jsx` — participant event listing and selection.
- `Payment.jsx` — payment checkout experience.
- `Scanner.jsx` — general scanning interface.
- `ScannerPage.jsx` — event-specific scanning page.
- `ScanHistory.jsx` — scanner activity history view.
- `EventDashboard.jsx` — nested event control panel.
- `EventOverview.jsx` — event summary and ticket generation.
- `EventAnalytics.jsx` — event-level analytics panels.
- `AdminFeedback.jsx` — feedback review and admin moderation.

##### `frontend/src/styles/`

- CSS files for dedicated pages and UI features.

## Frontend Architecture

### App Routing

The React application uses `react-router-dom` to define routes by role.

- Public routes: `/`, `/login`, `/register`
- Admin routes: `/dashboard`, `/manage`, `/scan-history`
- Scanner route: `/scanner`
- Event portal: `/event/:eventId` with nested child routes
- Participant route: `/events`
- Participant payment route: `/payment/:registrationId`

### Components & Pages

- `Home.jsx` — animated landing experience with calls to action.
- `Login.jsx` — OAuth2-style login using `axios` form posting to `/auth/login`.
- `Register.jsx` — new user registration using `POST /auth/register`.
- `Dashboard.jsx` — admin analytics page built with `recharts`.
- `ManageEvents.jsx` — event administration panel.
- `ParticipantEvents.jsx` — event browsing for participants.
- `Payment.jsx` — payment integration page and status handling.
- `Scanner.jsx` / `ScannerPage.jsx` — scanner UI enabling QR verification flows.
- `ScanHistory.jsx` — scanner audit trail and export capabilities.
- `EventDashboard.jsx` — nested section wrapper for selected event context.
- `EventOverview.jsx` — event summary and ticket generation.
- `EventAnalytics.jsx` — event-specific charts and statistics.
- `AdminFeedback.jsx` — admin feedback moderation, ranking and deletion.

### Services

- `api.js` — global `axios` instance with auth header injection.
- `auth.js` — local storage token and role management.

### State Management

Simple local component state and localStorage are used for authentication and role-based routing. Role checking is performed inside `App.jsx` routes and page components.

## Backend Architecture

### Routing

The FastAPI backend organizes business logic into modular routers:

- `auth.py` — user signup and login
- `event.py` — event lifecycle and banner upload
- `sub_event.py` — session creation and management
- `registration.py` — participant registrations with validation
- `payment.py` — create order and mock verification
- `qr.py` — QR token generation after payment
- `ticket.py` — PDF ticket generation
- `feedback.py` — feedback submission and analytics ranking
- `dashboard.py` — dashboard metrics and CSV export
- `verification.py` — QR scanning and audit logging
- `admin.py` — administrative registration workflows
- `chatbot.py` — event assistant conversational interface
- `ws_dashboard.py` — WebSocket dashboard updates

### Controllers

Each router acts as a controller for a domain concept, handling validation, database persistence, and authorization.

### Services

- `payment_service.py` — encapsulates Razorpay order creation and signature verification.
- `pdf_service.py` — builds printable ticket PDFs with embedded QR codes.
- `qr_service.py` — creates signed QR tokens for event and food access.

### Models

SQLAlchemy ORM models represent the event ecosystem:

- `User` — accounts with roles and optional event staff assignment.
- `MainEvent` — primary event entity.
- `SubEvent` — sessions within a main event.
- `FoodPlan` — optional food add-ons.
- `Registration` — attendee registration and payment state.
- `RegistrationSubEvent` — session-specific registration joins.
- `RegistrationFood` — food plan assignment and usage tracking.
- `ScanLog` — audit of every QR scan.
- `Feedback` — collected participant reviews.

### Middleware & Utilities

- CORS middleware allows frontend origins at localhost for development.
- `SlowAPIMiddleware` enforces endpoint rate limiting.
- `OAuth2PasswordBearer` secures protected backend routes.

## API Documentation

### Health

- `GET /` — Base health check.

### Authentication

- `POST /auth/register` — Register a participant.
  - Body: `{ name, email, password }`

- `POST /auth/login` — Login and receive JWT.
  - Body: form fields `username`, `password`
  - Response: `{ access_token, token_type, role, event_id }`

### Main Events

- `POST /events/` — Create a main event (admin only).
- `GET /events/` — Get active public events.
- `GET /events/{event_id}` — Retrieve event details.
- `GET /events/admin/all` — Admin-only full event list.
- `PUT /events/{event_id}` — Update event details (admin only).
- `DELETE /events/{event_id}` — Soft delete an event (admin only).
- `PUT /events/{event_id}/end` — Mark event ended (admin only).
- `DELETE /events/sub-events/{sub_event_id}` — Remove sub-event (admin only).
- `POST /events/{event_id}/upload-banner` — Upload event banner image.

### Sub Events

- `POST /sub-events/{main_event_id}` — Create a sub-event within a main event.
- `GET /sub-events/{main_event_id}` — List sub-events for a main event.
- `PUT /sub-events/{sub_event_id}` — Update a sub-event.
- `DELETE /sub-events/{sub_event_id}` — Delete a sub-event.

### Registrations

- `POST /registrations/` — Create a registration.
  - Body: `{ main_event_id, sub_event_ids, food_plan_ids? }`

### Payments

- `POST /payments/create-order/{registration_id}` — Build payment order.
- `POST /payments/verify/{registration_id}` — Verify and commit mock payment.
- `POST /payments/mock-success/{registration_id}` — Trigger mock payment event and broadcast.

### QR & Ticketing

- `POST /qr/generate/{registration_id}` — Generate event and food QR tokens after successful payment.
- `GET /ticket/download/{registration_id}` — Download PDF ticket with QR codes.

### Feedback

- `POST /feedback/` — Submit event/sub-event feedback.
- `GET /feedback/ranking-advanced` — Compute advanced ranking and analytics.
- `GET /feedback/admin/{event_id}` — Admin fetch event feedback.
- `DELETE /feedback/admin/{feedback_id}` — Admin delete feedback.

### Admin Management

- `GET /admin/registrations/{event_id}` — List registrations for an event.
- `DELETE /admin/registrations/{registration_id}` — Remove a registration.
- `PATCH /admin/registrations/{registration_id}/payment` — Update payment status.

### Dashboard

- `GET /admin/dashboard/main-event/{event_id}` — Event-level dashboard metrics.
- `GET /admin/dashboard/sub-event-stats/{event_id}` — Sub-event registration analytics.
- `GET /admin/dashboard/export/{event_id}` — Export event registration CSV.
- `GET /admin/dashboard/status/{registration_id}` — Get scan and food status for a registration.

### Verification

- `POST /verify/` — Verify scanned QR token.
  - Query/body: `token`
- `GET /verify/history` — Scan history with optional filters.
- `GET /verify/history/export` — Export scan history CSV.

### WebSocket

- `WebSocket /ws/dashboard` — Live dashboard updates from backend broadcasts.

### Chatbot

- `POST /chatbot/` — Query event assistant.
  - Body: `{ message, user_id? }`

## Database Design

### Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ REGISTRATIONS : owns
    USERS ||--o{ SCAN_LOGS : scans
    USERS ||--o{ MAIN_EVENTS : creates
    MAIN_EVENTS ||--o{ SUB_EVENTS : contains
    MAIN_EVENTS ||--o{ FOOD_PLANS : offers
    MAIN_EVENTS ||--o{ REGISTRATIONS : hosts
    MAIN_EVENTS ||--o{ FEEDBACKS : receives
    REGISTRATIONS ||--o{ REGISTRATION_SUB_EVENTS : includes
    REGISTRATIONS ||--o{ REGISTRATION_FOODS : includes
    REGISTRATIONS ||--o{ SCAN_LOGS : logs
    REGISTRATIONS ||--o{ FEEDBACKS : collects
    SUB_EVENTS ||--o{ REGISTRATION_SUB_EVENTS : booked
    FOOD_PLANS ||--o{ REGISTRATION_FOODS : consumed

    USERS {
      int id PK
      string name
      string email
      string password_hash
      enum role
      int event_id FK
      datetime created_at
    }
    MAIN_EVENTS {
      int id PK
      string title
      text description
      string location
      datetime event_date
      int created_by FK
      bool is_active
      bool is_ended
      string banner_url
    }
    SUB_EVENTS {
      int id PK
      int main_event_id FK
      string title
      text description
      int capacity
      float price
      datetime start_time
      datetime end_time
    }
    FOOD_PLANS {
      int id PK
      int main_event_id FK
      string name
      text description
      float price
      int max_usage
    }
    REGISTRATIONS {
      int id PK
      int user_id FK
      int main_event_id FK
      float total_amount
      string payment_status
      string main_event_qr_token
      string food_qr_token
      string participant_name
      string participant_email
      string participant_phone
      string participant_location
      datetime created_at
    }
    REGISTRATION_SUB_EVENTS {
      int id PK
      int registration_id FK
      int sub_event_id FK
      bool attendance_status
      string qr_token
    }
    REGISTRATION_FOODS {
      int id PK
      int registration_id FK
      int food_plan_id FK
      string qr_token
      int used_count
    }
    SCAN_LOGS {
      int id PK
      int registration_id FK
      string scan_type
      string status
      int scanned_by FK
      datetime scanned_at
    }
    FEEDBACKS {
      int id PK
      int registration_id FK
      int main_event_id
      int sub_event_id
      int rating
      string review
      datetime created_at
    }
```

### Relationship Summary

- A `User` can register for many events.
- A `User` may also be staff for one `MainEvent` at a time.
- A `MainEvent` contains multiple `SubEvent` and `FoodPlan` records.
- A `Registration` belongs to one user and one `MainEvent`.
- `RegistrationSubEvent` and `RegistrationFood` are join tables that record selected sessions and food plans.
- `ScanLog` tracks every QR scan attempt.
- `Feedback` ties ratings back to event attendance.

## Request Flow

```mermaid
sequenceDiagram
    participant Participant Browser
    participant Frontend React
    participant API FastAPI
    participant DB SQLAlchemy
    participant Auth Security

    Participant Browser->>Frontend React: User clicks login/register
    Frontend React->>API FastAPI: POST /auth/login or /auth/register
    API FastAPI->>DB SQLAlchemy: validate user / store record
    DB SQLAlchemy-->>API FastAPI: user payload
    API FastAPI->>Auth Security: verify credentials / hash password
    Auth Security-->>API FastAPI: auth result
    API FastAPI-->>Frontend React: JWT token and role
    Frontend React-->>Participant Browser: save token, redirect
```

## Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant API
    participant Security
    participant DB

    User->>Browser: enters email/password
    Browser->>API: POST /auth/login
    API->>DB: fetch User by email
    DB-->>API: user record
    API->>Security: verify password
    Security-->>API: result
    API->>Security: create_access_token
    API-->>Browser: bearer token + role + event_id
    Browser->>Browser: stores token in localStorage
    Browser->>API: request protected endpoint with Authorization header
    API->>Security: get_current_user
    Security->>DB: validate token user
    DB-->>Security: user lookup
    Security-->>API: current_user
    API-->>Browser: protected resource response
```

## Data Flow

```mermaid
flowchart TB
    A[Participant UI] -->|POST /registrations| B[FastAPI Registration Router]
    B --> C[Validation & Business Rules]
    C --> D[SQLAlchemy ORM]
    D --> E[(Database)]
    D --> F[QR Service]
    D --> G[Payment Service]
    E -->|Registration record| B
    B -->|HTTP Response| A
```

## Installation

1. Clone the repository.
2. Create a `.env` file in `backend/` with required variables.
3. Install backend dependencies.

```bash
cd backend
python -m pip install -r requirements.txt
```

4. Install frontend dependencies.

```bash
cd ../frontend
npm install
```

## Environment Variables

Create a `backend/.env` file with at least:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/eventdb
SECRET_KEY=replace_this_with_a_secure_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=600
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

> Note: `.env` is excluded by `.gitignore` and should never be committed.

## Local Development

### Start Backend

```bash
cd backend
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

### Start Frontend

```bash
cd frontend
npm run dev
```

### Access

- Frontend: `http://localhost:5173`
- Backend docs: `http://127.0.0.1:8000/docs`

## Build Process

### Frontend Build

```bash
cd frontend
npm run build
```

### Backend Packaging

Deploy the backend with a WSGI server or ASGI server such as Uvicorn/Gunicorn.

## Deployment

This repository supports deployment to any Python/Node hosting environment.

Recommended production workflow:

1. Build the frontend and deploy static assets to a CDN or static host.
2. Run the backend with `uvicorn` behind a reverse proxy.
3. Set environment variables in the production environment.
4. Use PostgreSQL or a managed SQL database.

Example runtime command:

```bash
cd backend
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## Security

- Passwords are hashed with `bcrypt` via `passlib`.
- JWT tokens are issued with a secret key and validated on every protected route.
- Role-based guards enforce access for admin, scanner, event staff, and participants.
- `verify` endpoints use rate limiting with `slowapi`.
- CORS is restricted to local development origins.
- The `.gitignore` file excludes `.env`, virtual environments, and Node modules.

## Error Handling

The backend uses FastAPI `HTTPException` to surface errors consistently.

- `401` for unauthorized access
- `403` for forbidden actions
- `404` for missing resources
- `400` for validation or business rule failures

Request and response payloads should include clear messages for the frontend.

## Logging

- `verification.py` configures request logging for QR scanning operations.
- `FastAPI` provides request lifecycle logging when run with Uvicorn.
- Additional logging can be added to routers and services for audit and troubleshooting.

## Performance Optimization

- SQLAlchemy session management ensures efficient database access.
- `FastAPI` and Uvicorn provide asynchronous request handling.
- QR and ticket generation are implemented in dedicated service utilities.
- WebSocket broadcast reduces polling for real-time updates.
- Rate limiting prevents scanner endpoint overload.

## Testing

There are no dedicated automated tests included. Recommended future coverage:

- unit tests for routers and services
- integration tests for registration and scan flows
- frontend component tests with React Testing Library
- end-to-end tests for auth and payment flows

## Future Improvements

- Add automated test suites and CI/CD pipelines.
- Introduce Docker support and container orchestration.
- Expand chatbot context and event personalization.
- Add event calendar views and seat-level management.
- Implement production-grade payment hooks and refund flows.
- Harden security with refresh tokens and stricter rate limits.
- Add role management and user administration UI.
- Introduce caching for dashboard queries.

## Contributing

Contributions are welcome. Suggested workflow:

1. Fork the repository.
2. Create a feature branch.
3. Add tests and documentation.
4. Submit a pull request with a clear description.

## License

No explicit license is provided in this repository. Add a license file to define reuse, distribution, and contribution terms.

## Author

Original repository owner and maintainers of the Smart Centralized Event Management System.

## Acknowledgements

- FastAPI
- React
- Vite
- SQLAlchemy
- ReportLab
- Razorpay
- OLLAMA
- slowapi
- Axios
- Recharts

## Conclusion

This repository delivers a comprehensive event management platform suitable for enterprise event operations. It combines modern API architecture, rich frontend experiences, QR-based verification, and analytics while remaining extensible for future growth.
