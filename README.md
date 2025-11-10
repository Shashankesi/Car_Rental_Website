# 🎯 QUICK START - Your Project in 2 Minutes

## What You Have

You built a **Car Rental Management System** with:

### 🖥️ FRONTEND (What users see)
- **Technology:** React (JavaScript)
- **Location:** `frontend/` folder
- **Running on:** Port 5173
- **Features:**
  - Login & Register
  - View vehicles
  - Book vehicles
  - View & manage bookings
  - Admin can manage users

### 🔧 BACKEND (Processing data)
- **Technology:** Java Spring Boot
- **Location:** `backend/` folder
- **Services:**
  - car-services (Port 8082)
  - userauth-services (Port 8083)
  - discoveryserver (Port 9014)
  - API-gateway (Port 8081)

---

## 🚀 START THE APP

### Open Terminal 1 - Start Frontend
```bash
cd frontend
npm run dev
```
Open: http://localhost:5173

### Open Terminal 2 - Start Backend (Optional)
```bash
cd backend/car-services
./mvnw.cmd spring-boot:run
```

---

## 🔐 LOGIN CREDENTIALS

**Admin:**
- Email: harish@gmail.com
- Password: harish123

**User:**
- Email: raj@gmail.com  
- Password: raj123

---

## 📊 CURRENT STATUS

✅ **Frontend:** Working 100%
- All features coded
- Uses browser storage (localStorage)
- No backend connection needed right now

❌ **Backend:** Not connected yet
- Java services compiled
- But frontend doesn't use them
- Would need MySQL database

---

## 📁 WHERE IMPORTANT CODE IS

| What | File | What it does |
|-----|------|-------------|
| Login page | `frontend/src/components/Login.jsx` | User login/register |
| All vehicles | `frontend/src/components/Vehicles.jsx` | Show vehicles |
| Book vehicle | `frontend/src/components/Booking.jsx` | Create booking |
| My bookings | `frontend/src/components/MyBookings.jsx` | View user bookings |
| Admin panel | `frontend/src/components/UserManagement.jsx` | Manage users |
| User data | `frontend/src/services/authService.js` | User info (6 demo users) |
| Vehicle data | `frontend/src/services/carService.js` | Vehicle info (4 cars) |
| Booking logic | `frontend/src/services/bookingService.js` | Booking operations |

---

## 🔄 HOW IT WORKS (Simple Flow)

```
1. User opens browser
   ↓
2. Sees login page (React shows it)
   ↓
3. Enters email + password
   ↓
4. JavaScript checks if user exists (in localStorage)
   ↓
5. If yes → Shows dashboard
   ↓
6. User clicks "Vehicles"
   ↓
7. JavaScript gets vehicles from localStorage
   ↓
8. Shows 4 cars with prices
   ↓
9. User clicks "Book Now"
   ↓
10. Saves booking to localStorage
   ↓
11. Shows confirmation
```

---

## 📱 FEATURES YOU HAVE

### For Users
- ✅ Register account (with role selection)
- ✅ Login with email/password
- ✅ View available vehicles
- ✅ Book vehicles
- ✅ View my bookings
- ✅ Edit booking dates
- ✅ Cancel bookings
- ✅ Delete bookings

### For Admins
- ✅ Login as admin
- ✅ View all users
- ✅ Edit user details
- ✅ Delete user accounts
- ✅ View all bookings

### For Everyone
- ✅ Dark mode
- ✅ Mobile responsive
- ✅ Indian phone format
- ✅ Hindi + English names

---

## 🎯 6 DEMO USERS READY TO TEST

### 2 Admins
1. harish@gmail.com / harish123
2. admin@gmail.com / admin123

### 4 Regular Users
1. raj@gmail.com / raj123
2. priya@gmail.com / priya123
3. amit@gmail.com / amit123
4. nisha@gmail.com / nisha123

All with Indian names like:
- हरीश कुमार (Harish Kumar)
- राज कुमार (Raj Kumar)
- प्रिया सिंह (Priya Singh)

---

## 💾 WHERE DATA IS STORED

**Right now:** Browser's localStorage
- Data stored locally in browser
- Lost if you clear cache
- Only works in that browser

**Eventually:** MySQL Database
- Data stored on server
- Accessible from anywhere
- Permanent storage

---

## 🔌 JAVA CODE LOCATIONS

### Vehicle Management (Java)
```
backend/car-services/src/main/java/
├─ controller/VehicleController.java     ← REST APIs
├─ entity/Vehicle.java                   ← Vehicle model
├─ repository/VehicleRepository.java      ← Database queries
└─ service/VehicleService.java            ← Business logic
```

### User Authentication (Java)
```
backend/userauth-services/src/main/java/
├─ controller/AuthController.java        ← Login/Register APIs
├─ entity/User.java                      ← User model
└─ service/AuthService.java              ← Authentication logic
```

---

## 📚 UNDERSTAND MORE

**Read:** `HOW_PROJECT_WORKS.md` (Detailed explanation)

It explains:
- Full project structure
- Data flow diagrams
- How frontend and backend talk
- Database schema
- How to connect them
- What each file does

---

## ⚡ QUICK COMMANDS

```bash
# Start Frontend
cd frontend
npm run dev

# Start Backend Car Service
cd backend/car-services
./mvnw.cmd spring-boot:run

# Install dependencies (first time)
npm install

# Build for production
npm run build

# Check if ports are in use
netstat -ano | findstr :5173
netstat -ano | findstr :8082
```

---

## ✅ WHAT TO TEST

1. **Login**
   - Try admin login
   - Try user login
   - Try wrong password

2. **Booking**
   - View vehicles
   - Book a car
   - Check my bookings
   - Edit booking dates
   - Cancel booking

3. **Admin**
   - View all users
   - Edit user name
   - Delete user

4. **Design**
   - Toggle dark mode
   - Test on mobile
   - Check Hindi names display

---

## 🎉 YOU'RE DONE READING!

Just run:
```bash
cd frontend
npm run dev
```

Then open: http://localhost:5173

**Login with:**
- Email: raj@gmail.com
- Password: raj123

**Start using your Car Rental System! 🚗**

---

**Questions? Read `HOW_PROJECT_WORKS.md` for complete details!**
