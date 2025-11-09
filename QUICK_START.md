# 🚀 QUICK START - Car Rental Management System

## 📝 Demo Credentials
```
Email:    demo@demo.com
Password: demo123
Role:     ADMIN
```

---

## ⚡ Startup Instructions (Windows PowerShell)

### Open 5 PowerShell terminals and run these commands:

**Terminal 1: Eureka Discovery Server**
```powershell
cd backend/discoveryserver
./mvnw spring-boot:run
```

**Terminal 2: Auth Service**
```powershell
cd backend/userauth-services
./mvnw spring-boot:run
```
✅ Look for this message:
```
Demo user created: email='demo@demo.com' password='demo123' role=ADMIN
```

**Terminal 3: Car Service**
```powershell
cd backend/car-services
./mvnw spring-boot:run
```

**Terminal 4: API Gateway**
```powershell
cd backend/API-gateway
./mvnw spring-boot:run
```

**Terminal 5: Frontend**
```powershell
cd frontend
npm install
npm run dev
```

---

## 🌐 Access URLs

| Service | URL |
|---------|-----|
| **Frontend** | http://localhost:5173 |
| **Eureka Dashboard** | http://localhost:9014 |
| **Auth Service** | http://localhost:8083 |
| **API Gateway** | http://localhost:8082 |
| **H2 Database (Auth)** | http://localhost:8083/h2-console |

---

## ✅ Verify All Services are Running

Visit **http://localhost:9014** and confirm you see:
- ✅ userauth-services (UP)
- ✅ car-service (UP)
- ✅ API-gateway (UP)

If any show RED, wait 30 seconds and refresh.

---

## 🎯 First Login Steps

1. Open http://localhost:5173 in your browser
2. Enter:
   - **Email:** `demo@demo.com`
   - **Password:** `demo123`
3. Click **Login**
4. You should see the **Dashboard**

---

## 🎨 Available Features

After login, you can:
- ✅ View vehicles catalog
- ✅ Make bookings
- ✅ View booking history
- ✅ Manage users (admin only)
- ✅ Toggle dark mode
- ✅ View booking management (admin only)

---

## 🔧 Database Info

Both services use **in-memory H2 database**:
- No MySQL installation needed ✅
- No setup required ✅
- Data auto-initialized ✅
- Resets when service restarts (normal for demo)

---

## 🆘 If Something Goes Wrong

1. **Check Java version:** `java -version` (needs Java 17+)
2. **Check Node version:** `node -v` (needs Node 16+)
3. **Restart all services** in this order:
   - Stop all terminals
   - Start Eureka first (Terminal 1)
   - Wait 10 seconds
   - Start Auth Service (Terminal 2)
   - Wait 10 seconds
   - Start Car Service (Terminal 3)
   - Start API Gateway (Terminal 4)
   - Start Frontend (Terminal 5)

4. **Check Eureka:** Services take 30 seconds to register
5. **Clear browser cache:** Hard refresh (Ctrl+Shift+R)

---

## 📋 Summary

✨ **No database setup needed**  
✨ **No configuration files to edit**  
✨ **Just run 5 commands and login**  
✨ **All features ready to demo**

**Ready? Login with `demo@demo.com` / `demo123` 🚗**
