# Aerixon – Emergency Dispatch Backend

Aerixon is a production-ready backend system designed to improve emergency response by prioritizing critical cases and allocating ambulances reliably.

---

## Problem

Traditional emergency dispatch systems often rely on first-come-first-serve logic, which can delay high-severity cases when resources are limited.  
Lack of prioritization, retries, and observability can lead to inefficient and unsafe outcomes.

---

## Solution

Aerixon introduces a priority-aware emergency dispatch backend that dynamically allocates ambulances based on severity and availability.  
The system is designed with correctness, reliability, and observability as first-class concerns.

---

## Key Features

- Priority-based emergency handling  
- Atomic ambulance allocation to prevent double assignments  
- Retry mechanism when no ambulances are available  
- JWT-based authentication for secure access  
- Audit logs for traceability  
- Metrics for system observability  

---

## Tech Stack

- **Backend:** Node.js, Express  
- **Database:** MongoDB Atlas  
- **Authentication:** JWT  
- **Deployment:** Render  

---

## Live Deployment

https://aerixon-backend.onrender.com

---

## API Overview

- `POST /auth/login` – Authenticate users  
- `POST /emergencies` – Create emergency requests  
- `POST /allocate` – Allocate ambulance manually  
- `POST /auto-allocate` – Automatic priority-based allocation  
- `GET /metrics` – System metrics  
- `GET /audit-logs` – Audit trail  

> Note: Most routes require an Authorization header with a valid JWT token.

---

## Design Focus

Aerixon emphasizes:
- Safe concurrency handling  
- Clear state transitions  
- Fail-safe behavior under resource constraints  
- Production-grade backend structure  

---

## Author

Ujjwal Kumar  
