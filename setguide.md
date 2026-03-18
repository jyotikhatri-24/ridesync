# RideSyn Project Setup Guide

Welcome to the RideSyn repository, a scalable ride-sharing platform built with React and multiple Express microservices.

## Project Structure
The repository contains the frontend React application (`client/`) and 8 distinct microservices:

1. `client/` - Frontend application
2. `api-gateway/` (Port 5000)
3. `auth-service/` (Port 5001)
4. `user-service/` (Port 5002)
5. `driver-service/` (Port 5003)
6. `ride-service/` (Port 5004)
7. `location-service/` (Port 5005)
8. `payment-service/` (Port 5006)
9. `notification-service/` (Port 5007)

## Prerequisites
- Node.js (v18+ recommended)
- `npm` or `yarn`

## Complete Setup
From the root of `RideSync`, run the following commands to install dependencies for the root package and all subdirectories simultaneously:

```bash
# Install concurrently at the root to run multiple servers
npm install

# Initialize environments (If not done yet by script)
cd client && npm install && cd ..
cd api-gateway && npm install && cd ..
cd auth-service && npm install && cd ..
cd user-service && npm install && cd ..
cd driver-service && npm install && cd ..
cd ride-service && npm install && cd ..
cd location-service && npm install && cd ..
cd payment-service && npm install && cd ..
cd notification-service && npm install && cd ..
```

## Running the Application

### Method 1: All at once (Recommended)
We use `concurrently` to start all 8 microservices and the Vite React frontend with a single command. In the **root directory (`RideSync/`)**, run:
```bash
npm start
```
This will boot up the entire backend stack and open the React application in your browser at `http://localhost:5173`.

### Method 2: Manually Running Individual Services
If you prefer to test a single app (for example the `auth-service`):
```bash
cd auth-service
node index.js
```
And to start the client alone:
```bash
cd client
npm run dev
```

## Environment Variables (.env)
*(Currently, basic template variables are not strictly required for Day 1 and 2, but you should create `.env` files inside each service as we build out database connections on Days 3+).*
- Example Auth service `.env`: `PORT=5001`, `JWT_SECRET=mysecret`, `MONGO_URI=your_db_connection`
