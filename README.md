# 🚗 RideSync—  Microservices Ride-Sharing Platform
RideSync is a scalable full-stack microservices system . It is designed with a strong focus on clean architecture, distributed systems, and real-time communication, handling everything from ride booking to driver tracking and payments.

## 🏗️ System Architecture

RideSync operates as a distributed system with **8 specialized microservices** orchestrated through a centralized API Gateway.

```
                            ┌──────────────────────┐
                            │   React Frontend     │
                            │      (:5173)         │
                            └──────────┬───────────┘
                                       │
                            ┌──────────▼───────────┐
                            │    API Gateway        │
                            │      (:5010)          │
                            │  • JWT Verification   │
                            │  • Correlation IDs    │
                            │  • Proxy Routing      │
                            └──┬───┬───┬───┬───┬───┘
                               │   │   │   │   │
           ┌───────────────────┘   │   │   │   └───────────────────┐
           │         ┌─────────────┘   │   └─────────────┐         │
           ▼         ▼                 ▼                 ▼         ▼
    ┌────────────┬────────────┬────────────┬────────────┬────────────┐
    │  Auth Svc  │  User Svc  │  Ride Svc  │ Driver Svc │  Loc Svc   │
    │   :5001    │   :5002    │   :5004    │   :5003    │   :5005    │
    │  Register  │  Profiles  │ Lifecycle  │  Matching  │ Socket.IO  │
    │  Login/JWT │  Identity  │   State    │Redis Cache │ Real-time  │
    └─────┬──────┴─────┬──────┴─────┬──────┴──┬──┬──────┴─────┬─────┘
          │            │            │         │  │            │
          │     ┌────────────┬────────────┐   │  │            │
          │     │Payment Svc │ Notif Svc  │   │  │            │
          │     │   :5006    │   :5007    │   │  │            │
          │     │  Stripe    │  Alerts    │   │  │            │
          │     └─────┬──────┴─────┬──────┘   │  │            │
          │           │            │          │  │            │
          ▼           ▼            ▼          ▼  │            ▼
    ┌─────────────────────────────────────────┐  │  ┌─────────────┐
    │          MongoDB Atlas (Cloud)          │  │  │    Redis     │
    │   auth · user · ride · payment · notif │  └──│    Cache     │
    └─────────────────────────────────────────┘     └─────────────┘
```

---

## ✨ Key Features

- **🛡️ Centralized API Gateway**: Single Entry Point (port 5010) with JWT validation and Correlation ID injection.
- **📍 Real-time Tracking**: Live driver location updates on the map using **Socket.IO**.
- **⚡ High-Speed Matching**: Redis-backed driver availability caching for sub-millisecond lookups.
- **🔍 Distributed Tracing**: Automated generation of `x-correlation-id` to trace requests across all 9 services.
- **💳 Cloud Payments**: Stripe Checkout Sessions integration for secure, production-grade transaction handling.
- **🔄 Ride State Machine**: Robust ride lifecycle management (REQUESTED ➡️ MATCHED ➡️ ACCEPTED ➡️ STARTED ➡️ COMPLETED).
- **📂 ESM Ready**: Built natively using Node.js ES Modules (import/export) for modern performance.
- **🌐 MongoDB Atlas Integration**: Fully configured for cloud-native persistence — zero local database overhead.

---

## 🛠️ Tech Stack

- **Frontend**: React 18 (Vite), Axios, Socket.io-client, CSS3.
- **Edge Layer**: Express, http-proxy-middleware, JWT, UUID.
- **Core Logic**: Node.js, Express, Mongoose.
- **Data Layers**: MongoDB Atlas (Primary), Redis (Caching).
- **Tooling**: Concurrently (One-command startup), Dotenv (Env Management).

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js** v18+ 
- **MongoDB Atlas** Account (Get your connection string)
- **Redis** (Local or Cloud instance)

### 2. Installation
```bash
git clone https://github.com/your-username/RideSync.git
cd RideSync
npm install  # Installs root-level 'concurrently'
```

### 3. Configuration
Every service directory (e.g., `auth-service/`, `ride-service/`) includes a `.env` file. You must update:
- `MONGO_URI`: Your MongoDB Atlas connection string.
- `JWT_SECRET`: A consistent secret across all services.
- `API_GATEWAY`: `http://localhost:5010`

### 4. Running the Ecosystem
```bash
npm start
```
This single command spins up **all 8 services and the React frontend** simultaneously.

---

## 🔌 API Reference (Gateway Port 5010)

| Service | Root Path | Protected? | Use Case |
|---|---|---|---|
| **Auth** | `/api/auth` | No | Registration & Login |
| **Users** | `/api/users` | Yes | Profile Management |
| **Drivers** | `/api/drivers`| Yes | Status & Onboarding |
| **Rides** | `/api/rides` | Yes | Booking & Lifecycle |
| **Payment** | `/api/payment`| Yes | Transaction Initiation |

---

## 📁 Standardized Folder Pattern
Every microservice in this repo follows a strict, scalable pattern:
- `config/`: DB & Env configuration
- `controllers/`: Handle HTTP requests
- `services/`: Business logic & 3rd-party integrations
- `models/`: Mongoose schemas
- `middleware/`: Auth & Error handling
- `routes/`: Endpoint definitions

---

## 📄 License
RideSync is released under the **ISC License**. Open-source contribution is welcome!
