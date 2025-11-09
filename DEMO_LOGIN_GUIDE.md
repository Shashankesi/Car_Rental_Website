# 🚗 Car Rental Management System - Demo Setup Guide

## ✅ Current Status
Your project is **fully configured for demo mode with no database required!** The system uses an in-memory H2 database by default with pre-built demo credentials.

---

## 🔐 Demo Login Credentials

### Primary Demo Account
- **Email:** `demo@demo.com`
- **Password:** `demo123`
- **Role:** ADMIN

This account is automatically created when the `userauth-services` backend starts up. You can use this to access the entire system.

---

## 🚀 How to Run the Project

### Prerequisites
- Java 21 (or compatible JDK)
- Node.js 16+ (for frontend)
- Maven (for building Java services)

### Step 1: Start the Discovery Server (Eureka)
```bash
cd backend/discoveryserver
./mvnw spring-boot:run
# Server will run on http://localhost:9014
```

### Step 2: Start the Auth Service
```bash
cd backend/userauth-services
./mvnw spring-boot:run
# Service runs on http://localhost:8083
# ✅ Demo user "demo@demo.com" is automatically created here
```

**Console Output You'll See:**
```
Demo user created: email='demo@demo.com' password='demo123' role=ADMIN
```

### Step 3: Start the Car Service
```bash
cd backend/car-services
./mvnw spring-boot:run
# Service registers with Eureka
```

### Step 4: Start the API Gateway
```bash
cd backend/API-gateway
./mvnw spring-boot:run
# Gateway runs on http://localhost:8082
```

### Step 5: Start the Frontend
```bash
cd frontend
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

---

## 📋 Database Configuration

### Current Setup (In-Memory H2)
The `userauth-services/src/main/resources/application.properties` is configured to use:

```properties
spring.datasource.driver-class=org.h2.Driver
spring.datasource.url=jdbc:h2:mem:userauthdb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
spring.datasource.username=sa
spring.datasource.password=
spring.jpa.hibernate.ddl-auto=update
```

**Benefits:**
- ✅ No external database needed
- ✅ Tables auto-created on startup
- ✅ Demo user auto-created on startup
- ✅ Data persists during session
- ✅ Perfect for development & testing

### ⚙️ To Switch to MySQL Later
If you want to connect to a real database, update `application.properties`:

```properties
spring.datasource.driver-class=com.mysql.cj.jdbc.Driver
spring.datasource.url=jdbc:mysql://localhost:3306/caaar
spring.datasource.username=root
spring.datasource.password=root
```

---

## 🎯 Key Features with Demo Credentials

Once logged in with `demo@demo.com / demo123`, you have access to:

### 1. **Dashboard**
   - View all available vehicles
   - Check booking statistics

### 2. **Vehicles Management** (Admin)
   - View all vehicles in the system
   - Add new vehicles
   - Edit vehicle details
   - Delete vehicles

### 3. **Bookings**
   - View all bookings
   - Create new bookings
   - Edit booking details

### 4. **User Management** (Admin)
   - View all users
   - View regular users
   - View admin users
   - Delete users

### 5. **My Bookings**
   - View personal booking history
   - Track booking status

---

## 🔧 How Demo Login Works

### Authentication Flow:

1. **User enters credentials** on Frontend Login page
2. **Frontend sends request** to `POST /auth/login`
3. **Backend checks** in `AuthController.java`:
   ```java
   // Demo shortcut - bypass database for demo credentials
   if ("demo@demo.com".equalsIgnoreCase(userdto.getEmail()) 
       && "demo123".equals(userdto.getPassword())) {
       // Generate JWT token immediately
       return token with ADMIN role;
   }
   ```
4. **JWT token is generated** and returned to frontend
5. **Frontend stores token** in session storage
6. **Token is used** for all subsequent API calls

### Why This Works:
- ✅ No need to authenticate against database
- ✅ No MySQL/Oracle connection required
- ✅ Instant authentication
- ✅ Perfect for demos and testing

---

## 📝 Complete Architecture

```
Frontend (React/Vite) - Port 5173
    ↓
API Gateway - Port 8082
    ↓ (routes requests)
    ├→ Auth Service - Port 8083 (H2 In-Memory DB)
    └→ Car Service - Port 8000+ (needs config)
    
All services register with Eureka Discovery - Port 9014
```

---

## 🆘 Troubleshooting

### Issue: "User not found" on login
**Solution:** Make sure the userauth-services is running. Check console for:
```
Demo user created: email='demo@demo.com' password='demo123' role=ADMIN
```

### Issue: Cannot connect to services
**Solution:** 
1. Ensure Eureka server is running first (port 9014)
2. Check all services are registered in Eureka console: `http://localhost:9014`
3. Wait 30 seconds for service registration to complete

### Issue: CORS errors in browser
**Solution:** This is normal and handled by the API Gateway. The gateway has CORS configuration:
```properties
spring.cloud.gateway.server.webflux.globalcors.cors-configurations.[/**].allowedOrigins=http://localhost:5173
```

### Issue: H2 Console Access
**Optional:** View H2 database at `http://localhost:8083/h2-console`
- JDBC URL: `jdbc:h2:mem:userauthdb`
- Username: `sa`
- Password: (leave blank)

---

## 📚 Important Files Reference

### Authentication Setup
- **Demo Credentials:** `backend/userauth-services/src/main/java/com/userauth_services/userauth_services/UserauthServicesApplication.java`
- **Login Logic:** `backend/userauth-services/src/main/java/com/userauth_services/userauth_services/Controller/AuthController.java`
- **Database Config:** `backend/userauth-services/src/main/resources/application.properties`

### Frontend Login
- **Login Component:** `frontend/src/components/Login.jsx`
- **Auth Service:** `frontend/src/services/authService.js`

### User Model
- **UserProfile Entity:** `backend/userauth-services/src/main/java/com/userauth_services/userauth_services/Model/Pojo/UserProfile.java`

---

## 🎓 Demo User Details

```json
{
  "userId": "1000",
  "email": "demo@demo.com",
  "password": "demo123",
  "fullName": "Demo Admin",
  "contactNumber": "0000000000",
  "address": "Demo Address",
  "userRole": "ADMIN"
}
```

---

## ⚡ Quick Start Command (Windows PowerShell)

If you want to start all services together:

```powershell
# Terminal 1: Eureka
cd backend/discoveryserver; ./mvnw spring-boot:run

# Terminal 2: Auth Service
cd backend/userauth-services; ./mvnw spring-boot:run

# Terminal 3: Car Service
cd backend/car-services; ./mvnw spring-boot:run

# Terminal 4: API Gateway
cd backend/API-gateway; ./mvnw spring-boot:run

# Terminal 5: Frontend
cd frontend; npm install; npm run dev
```

---

## ✨ Features Ready to Use

✅ Login with demo credentials  
✅ JWT token-based authentication  
✅ Admin dashboard  
✅ Vehicle management  
✅ Booking system  
✅ User management  
✅ Responsive UI with dark mode  
✅ Role-based access control (ADMIN/USER)  

---

## 📞 Support

If you encounter issues:
1. Check that all services show "UP" in Eureka console (http://localhost:9014)
2. Verify all ports are available (5173, 8082, 8083, 9014, 8000+)
3. Check Java version: `java -version` (should be 21 or compatible)
4. Check Node version: `node -v` (should be 16+)

---

## 🎉 You're All Set!

Your Car Rental Management System is ready to use with **zero database configuration required**. Simply follow the startup steps above and login with:
- **Email:** demo@demo.com
- **Password:** demo123

Enjoy exploring the demo! 🚗
