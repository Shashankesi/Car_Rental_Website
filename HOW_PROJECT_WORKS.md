# 🚗 Car Rental Management System - Complete Project Guide

## 📌 Project Overview

This is a **Car Rental Management System** with two parts:
1. **FRONTEND** (React with JavaScript) - What users see
2. **BACKEND** (Java Spring Boot) - Where data is stored and processed

---

## 🏗️ PROJECT STRUCTURE

```
car-rental-management-system/
│
├── frontend/                    # React Application
│   ├── src/
│   │   ├── components/         # React Components
│   │   │   ├── Login.jsx       # Login & Registration page
│   │   │   ├── Dashboard.jsx   # Admin/User Dashboard
│   │   │   ├── Vehicles.jsx    # Show all vehicles to book
│   │   │   ├── Booking.jsx     # Book a vehicle
│   │   │   ├── MyBookings.jsx  # View user's bookings
│   │   │   ├── UserManagement.jsx # Admin: View/Edit/Delete users
│   │   │   └── ... (other components)
│   │   │
│   │   ├── services/           # API Calls & Data Logic
│   │   │   ├── authService.js  # User login/register
│   │   │   ├── carService.js   # Vehicle data
│   │   │   ├── bookingService.js # Booking data
│   │   │   └── userService.js  # User data management
│   │   │
│   │   ├── App.jsx             # Main App file
│   │   └── main.jsx            # Entry point
│   │
│   └── package.json            # Dependencies (React, Axios, etc)
│
├── backend/
│   ├── car-services/           # Vehicle Management Service (Java)
│   │   ├── pom.xml            # Java dependencies
│   │   └── src/main/java/
│   │       └── com/cognizant/bootdemo/
│   │           ├── controller/VehicleController.java  # REST APIs
│   │           ├── entity/Vehicle.java               # Vehicle model
│   │           ├── repository/VehicleRepository.java # Database queries
│   │           └── service/VehicleService.java       # Business logic
│   │
│   ├── userauth-services/      # User Authentication Service (Java)
│   │   └── (Similar structure)
│   │
│   ├── discoveryserver/        # Eureka Discovery Server (Java)
│   │   └── For microservices discovery
│   │
│   └── API-gateway/            # API Gateway (Java)
│       └── Routes requests to services
```

---

## 🌐 WHAT HAPPENS WHEN YOU USE THE APP

### 1️⃣ **USER OPENS THE APP**

```
User Opens: http://localhost:5173 (Frontend)
                    ↓
React App Loads (JavaScript runs in browser)
                    ↓
Shows Login Page (created with React components)
```

### 2️⃣ **USER LOGS IN**

```
User enters Email + Password
                    ↓
JavaScript sends request to: Browser Storage (localStorage)
                    ↓
authService.js checks if user exists
                    ↓
If correct → Login successful, show Dashboard
If wrong  → Show error message
```

**Note:** Currently using localStorage (browser storage), not backend Java services.

### 3️⃣ **USER VIEWS VEHICLES**

```
User clicks "Vehicles"
                    ↓
Vehicles page loads (Vehicles.jsx component)
                    ↓
carService.js gets vehicle data from localStorage
                    ↓
Shows 4 vehicles:
- Honda City ₹1500/day
- Toyota Fortuner ₹3500/day
- Maruti Swift ₹1000/day
- BMW X5 ₹5000/day
```

### 4️⃣ **USER BOOKS A VEHICLE**

```
User clicks "Book Now"
                    ↓
Booking.jsx component opens
                    ↓
User selects dates
                    ↓
User clicks "Confirm Booking"
                    ↓
bookingService.js saves booking to localStorage
                    ↓
Booking confirmed ✅
```

### 5️⃣ **USER VIEWS THEIR BOOKINGS**

```
User clicks "My Bookings"
                    ↓
MyBookings.jsx gets user email from localStorage
                    ↓
Gets all bookings for that user
                    ↓
Shows booking with:
- Vehicle image
- Booking dates
- Total price
- Status (CONFIRMED, CANCELLED, etc)
```

### 6️⃣ **ADMIN VIEWS ALL USERS**

```
Admin clicks "User Management"
                    ↓
UserManagement.jsx loads
                    ↓
userService.js gets all users from localStorage
                    ↓
Shows table with:
- User ID
- Name (हिंदी & English)
- Email
- Phone (+91 format)
- Role (ADMIN/USER)
```

---

## 🔧 TECH STACK EXPLAINED

### **FRONTEND (What You See)**

| Technology | What it does | Where to find |
|---|---|---|
| **React 19** | Framework to create UI | `frontend/src/components/` |
| **JavaScript** | Programming language | All `.jsx` files |
| **Vite** | Development server | Runs on port 5173 |
| **CSS** | Styling pages | `.css` files in components |
| **localStorage** | Browser storage (like database) | Data saved in browser |

### **BACKEND (Processing Data)**

| Technology | What it does | Where to find |
|---|---|---|
| **Java 17** | Programming language | `backend/*/src/main/java/` |
| **Spring Boot** | Framework to build APIs | Controllers, Services |
| **Maven** | Package manager for Java | `pom.xml` files |
| **REST API** | Communication protocol | Controllers with @GetMapping, @PostMapping |
| **MySQL** | Database (when connected) | Not currently active |
| **Eureka** | Service discovery | `discoveryserver/` |

---

## 📁 KEY FILES EXPLAINED

### **FRONTEND FILES**

#### `frontend/src/services/authService.js`
```javascript
// What it does: Handles user login and registration

MOCK_USERS = [
    {
        fullName: 'हरीश कुमार (Harish Kumar)',
        email: 'harish@gmail.com',
        password: 'harish123',
        userRole: 'ADMIN'
    },
    // ... more users
]

loginUser() → Checks if user exists → Returns token
registerUser() → Creates new user → Saves to localStorage
```

#### `frontend/src/services/carService.js`
```javascript
// What it does: Manages vehicle data

MOCK_VEHICLES = [
    { vehicleID: 1, vehicleName: 'Honda City', pricePerDay: 1500 },
    // ... more vehicles
]

getAllVehicles() → Returns all vehicles
addCar() → Create new vehicle
updateCar() → Modify vehicle details
deleteCar() → Remove vehicle
```

#### `frontend/src/services/bookingService.js`
```javascript
// What it does: Manages bookings

getAllBookings() → Get all bookings
getBookingsByUser(email) → Get user's bookings
createBooking() → Create new booking
cancelBooking() → Cancel a booking
updateBooking() → Update booking dates
deleteBooking() → Delete booking
```

#### `frontend/src/components/Login.jsx`
```javascript
// What it does: Login/Register page

Shows:
- Login form (Email + Password)
- Sign up form (Name + Phone + Role + Password)
- Role selection (USER or ADMIN)
- Demo credentials for testing

Demo Admin: harish@gmail.com / harish123
Demo User: raj@gmail.com / raj123
```

#### `frontend/src/components/MyBookings.jsx`
```javascript
// What it does: Show user's bookings

Gets:
1. User email from localStorage
2. All bookings where userEmail matches
3. Vehicle details for each booking

Shows:
- Vehicle image
- Booking dates
- Price
- Status
- Edit/Delete/Cancel buttons
```

#### `frontend/src/components/UserManagement.jsx`
```javascript
// What it does: Admin can manage users (Admin only)

Shows:
- Table of all registered users
- User name, email, phone, role

Admin can:
- Edit user details (name, phone)
- Delete user account
- View all users
```

---

### **BACKEND FILES (Java)**

#### `backend/car-services/src/main/java/controller/VehicleController.java`
```java
// What it does: REST API endpoints for vehicles

@RestController
@RequestMapping("/api/vehicles")
public class VehicleController {
    
    @GetMapping          // GET /api/vehicles → Get all vehicles
    public List<Vehicle> getAllVehicles()
    
    @GetMapping("/{id}") // GET /api/vehicles/1 → Get vehicle with ID 1
    public Vehicle getVehicleById(@PathVariable Long id)
    
    @PostMapping         // POST /api/vehicles → Create new vehicle
    public Vehicle createVehicle(@RequestBody Vehicle vehicle)
    
    @PutMapping("/{id}") // PUT /api/vehicles/1 → Update vehicle
    public Vehicle updateVehicle(@PathVariable Long id, @RequestBody Vehicle vehicle)
    
    @DeleteMapping("/{id}") // DELETE /api/vehicles/1 → Delete vehicle
    public void deleteVehicle(@PathVariable Long id)
}
```

#### `backend/car-services/src/main/java/entity/Vehicle.java`
```java
// What it does: Vehicle model (data structure)

@Entity
public class Vehicle {
    @Id
    private Long vehicleID;
    
    private String vehicleName;     // "Honda City"
    private Double pricePerDay;     // 1500
    private String pictureUrl;      // Image link
    private String fuelType;        // "Petrol"
    private String transmission;    // "Automatic"
    // ... more fields
}
```

#### `backend/userauth-services/`
```java
// What it does: User authentication service

Handles:
- User registration
- User login
- JWT token generation
- User validation

Endpoints:
POST /api/auth/register  → Create account
POST /api/auth/login     → Login user
GET  /api/auth/validate  → Validate token
```

#### `backend/discoveryserver/`
```java
// What it does: Eureka Service Discovery

When services (car-services, userauth-services) start:
1. They register themselves with Eureka
2. Eureka keeps track of all running services
3. Services can find each other by name
4. If one service goes down, others know immediately
```

---

## 🔄 DATA FLOW DIAGRAM

### **CURRENT SETUP (Frontend Only - Using localStorage)**

```
┌─────────────────┐
│  User Browser   │
│   (Frontend)    │
└────────┬────────┘
         │
    React App
    Running on
   Port 5173
         │
    ┌────▼────┐
    │localStorage│  ← Data stored in browser
    │          │
    │ app_users│
    │ app_vehicles│
    │ app_bookings│
    └──────────┘
```

### **FULL SETUP (If Backend Was Connected)**

```
┌─────────────────┐
│  User Browser   │
│   (Frontend)    │
│   React 19      │
│ Port: 5173      │
└────────┬────────┘
         │
      API Call
   (HTTP Request)
         │
    ┌────▼──────────────┐
    │  API Gateway      │
    │  (Spring Boot)    │
    │  Port: 8081       │
    └────┬────────┬─────┘
         │        │
    ┌────▼──┐  ┌──▼──────────┐
    │Car    │  │UserAuth     │
    │Service│  │Service      │
    │8082   │  │8083         │
    └────┬──┘  └──┬──────────┘
         │        │
    ┌────▼────┐   │
    │ MySQL   │   │
    │Database │   │
    └─────────┘   │
                  │
              ┌───▼─────────────┐
              │Eureka Discovery │
              │Server (9014)    │
              └─────────────────┘
```

---

## 👥 USER ROLES & WHAT THEY CAN DO

### **ADMIN (व्यवस्थापक)**
- Login with: `harish@gmail.com` / `harish123`
- Can do:
  ✅ View all registered users
  ✅ Edit user details (name, phone)
  ✅ Delete user accounts
  ✅ View all bookings
  ✅ View vehicles
  ✅ Cannot book vehicles themselves

### **USER (उपयोगकर्ता)**
- Login with: `raj@gmail.com` / `raj123`
- Can do:
  ✅ View available vehicles
  ✅ Book vehicles
  ✅ View own bookings
  ✅ Edit own booking dates
  ✅ Cancel own bookings
  ✅ Delete own bookings
  ✅ Cannot access user management

---

## 🗄️ DATA STORAGE

### **CURRENT: localStorage (Browser Storage)**

Data is stored in browser, not on server:

```javascript
// What's stored in browser:
localStorage.getItem('app_users')        // All users
localStorage.getItem('app_vehicles')     // All vehicles
localStorage.getItem('app_bookings')     // All bookings
localStorage.getItem('userEmail')        // Currently logged-in user

// Data is in JSON format
{
    "id": "1",
    "fullName": "हरीश कुमार (Harish Kumar)",
    "email": "harish@gmail.com",
    "password": "harish123",
    "contactNumber": "+91-9876543210",
    "userRole": "ADMIN"
}
```

**Problem:** Data is lost if user clears browser cache or uses different browser

### **FUTURE: MySQL Database (When Backend Connected)**

```
User's Laptop
    ↓
Frontend (React)
    ↓
Backend API (Java Spring Boot)
    ↓
MySQL Database (Remote Server)
    ↓
Data persists forever
Accessible from anywhere
Multiple users can access
```

---

## 🚀 HOW TO RUN THE PROJECT

### **START FRONTEND**

```bash
cd frontend
npm install          # Install dependencies (first time only)
npm run dev         # Start development server
```

Frontend runs on: **http://localhost:5173**

### **START BACKEND (Java Services)**

#### Start Car Services
```bash
cd backend/car-services
./mvnw.cmd spring-boot:run    # Windows
./mvnw spring-boot:run        # Mac/Linux
```

Car Service runs on: **http://localhost:8082**

#### Start User Auth Services
```bash
cd backend/userauth-services
./mvnw.cmd spring-boot:run
```

User Auth Service runs on: **http://localhost:8083**

#### Start Discovery Server (Eureka)
```bash
cd backend/discoveryserver
./mvnw.cmd spring-boot:run
```

Discovery Server runs on: **http://localhost:9014**

#### Start API Gateway
```bash
cd backend/API-gateway
./mvnw.cmd spring-boot:run
```

API Gateway runs on: **http://localhost:8081**

---

## 🔐 DEMO CREDENTIALS

### Admin Users
| Email | Password | Name |
|-------|----------|------|
| harish@gmail.com | harish123 | हरीश कुमार |
| admin@gmail.com | admin123 | विजय सिंह |

### Regular Users
| Email | Password | Name |
|-------|----------|------|
| raj@gmail.com | raj123 | राज कुमार |
| priya@gmail.com | priya123 | प्रिया सिंह |
| amit@gmail.com | amit123 | अमित पटेल |
| nisha@gmail.com | nisha123 | निशा शर्मा |

---

## 📱 FEATURES

### Login & Registration
- ✅ User registration with role selection (ADMIN/USER)
- ✅ Login with email and password
- ✅ Phone number validation (10 digits, +91 format)
- ✅ Password strength validation (min 8 characters)
- ✅ Role-based access control

### Vehicles
- ✅ View all vehicles with images
- ✅ See vehicle details (name, price, fuel type)
- ✅ Book vehicles (Admin can also add/edit/delete)

### Bookings
- ✅ Create booking with dates
- ✅ View own bookings
- ✅ Edit booking dates
- ✅ Cancel booking (change status to CANCELLED)
- ✅ Delete booking completely

### User Management (Admin Only)
- ✅ View all users
- ✅ Edit user details
- ✅ Delete user account
- ✅ Filter by user role

### General
- ✅ Dark mode toggle
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Bilingual support (English + हिंदी)
- ✅ Indian phone number format
- ✅ All data persists

---

## 🎯 KEY CONCEPTS

### **REST API (How Frontend Talks to Backend)**

Frontend sends requests like:

```javascript
// Get all vehicles
GET http://localhost:8082/api/vehicles

// Create new booking
POST http://localhost:8082/api/bookings
Body: { userId: 1, vehicleId: 2, dates: [...] }

// Update vehicle
PUT http://localhost:8082/api/vehicles/1
Body: { name: "New Name", price: 2000 }

// Delete booking
DELETE http://localhost:8082/api/bookings/1
```

Backend responds with:
```json
{
    "status": "success",
    "data": { ... },
    "message": "Operation completed"
}
```

### **JWT Authentication (Security)**

```
User Login
    ↓
Backend generates JWT Token
    ↓
Frontend stores token in localStorage
    ↓
For every API request: Token sent in header
    ↓
Backend verifies token
    ↓
If valid → Process request
If invalid → Return 401 Unauthorized
```

### **Microservices Architecture**

Instead of one big Java app, multiple small services:

```
Car Services
├─ Handles vehicle data
├─ Add/Edit/Delete cars
└─ Runs on port 8082

User Auth Services
├─ Handles user login/register
├─ Validates credentials
└─ Runs on port 8083

Both services are independent but work together
```

---

## 📊 DATABASE SCHEMA (When MySQL Connected)

### Users Table
```
users
├─ id (PRIMARY KEY)
├─ fullName (VARCHAR)
├─ email (VARCHAR, UNIQUE)
├─ password (VARCHAR)
├─ contactNumber (VARCHAR)
├─ userRole (VARCHAR: ADMIN/USER)
├─ address (TEXT)
└─ createdAt (TIMESTAMP)
```

### Vehicles Table
```
vehicles
├─ vehicleID (PRIMARY KEY)
├─ vehicleName (VARCHAR)
├─ pricePerDay (DECIMAL)
├─ pictureUrl (VARCHAR)
├─ fuelType (VARCHAR)
├─ transmission (VARCHAR)
└─ available (BOOLEAN)
```

### Bookings Table
```
bookings
├─ bookingId (PRIMARY KEY)
├─ userId (FOREIGN KEY → users.id)
├─ vehicleId (FOREIGN KEY → vehicles.vehicleID)
├─ fromDate (DATE)
├─ toDate (DATE)
├─ totalFare (DECIMAL)
├─ status (VARCHAR: CONFIRMED/CANCELLED)
└─ bookingDate (TIMESTAMP)
```

---

## ✅ WHAT'S WORKING NOW

✅ **Frontend (React) - 100%**
- Login/Register
- View vehicles
- Book vehicles
- View bookings
- Manage bookings
- Admin user management
- Dark mode
- Mobile responsive
- Indian names & phone format

❌ **Backend (Java) - Not Connected**
- Services compiled but not integrated with frontend
- Frontend uses localStorage instead of APIs
- No persistent database (data lost on browser clear)

---

## 🔄 NEXT STEPS TO CONNECT BACKEND

1. **Start all Java services**
   ```bash
   backend/discoveryserver    → Port 9014
   backend/API-gateway        → Port 8081
   backend/userauth-services  → Port 8083
   backend/car-services       → Port 8082
   ```

2. **Update Frontend API URLs**
   ```javascript
   // Change from localStorage to:
   const API_URL = "http://localhost:8081/api"
   
   // Make HTTP requests:
   axios.get(API_URL + "/vehicles")
   axios.post(API_URL + "/bookings", bookingData)
   ```

3. **Connect to MySQL Database**
   ```bash
   Update application.properties files in backend
   spring.datasource.url=jdbc:mysql://localhost:3306/car_rental
   ```

4. **Deploy to Server**
   - Frontend to Vercel/Netlify
   - Backend to AWS/Heroku
   - Database to AWS RDS

---

## 🎓 LEARNING PATH

1. **Understand Frontend** (React + JavaScript)
   - Learn how components work
   - Understand services and data flow
   - Study localStorage usage

2. **Understand Backend** (Java + Spring Boot)
   - Learn REST APIs
   - Understand controllers and services
   - Learn database queries

3. **Connect Frontend to Backend**
   - Replace localStorage with API calls
   - Implement authentication tokens
   - Test all features

4. **Deploy**
   - Build frontend: `npm run build`
   - Package backend: `mvn package`
   - Deploy to cloud

---

## 🆘 TROUBLESHOOTING

### "Frontend not loading"
```bash
cd frontend
npm install
npm run dev
```

### "Backend service not starting"
```bash
Check if port is in use
Make sure Java 17 is installed
Check Maven is installed
```

### "Bookings not showing"
```bash
Check localStorage in browser DevTools
Console → localStorage.getItem('app_bookings')
```

### "Login not working"
```bash
Try demo credentials:
Email: harish@gmail.com
Password: harish123
```

---

## 📞 CONTACT & SUPPORT

**Project Details:**
- Repository: Car_Rental_Website
- Owner: Shashankesi
- Branch: main

---

**🎉 Your Car Rental System is Ready! Start exploring! 🚗**
