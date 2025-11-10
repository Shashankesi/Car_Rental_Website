# 🚀 Quick Test Guide - Book Your First Car

## App is Running
✅ **URL:** http://localhost:5173

---

## Step 1: Login
1. Go to http://localhost:5173
2. Enter credentials:
   ```
   Email: raj@gmail.com
   Password: raj123
   ```
3. Click "Login"

**Expected:** Taken to "Find a Car" page ✅

---

## Step 2: Select a Vehicle
1. Click on any car (e.g., "Honda City ₹1500/day")
2. Check the vehicle details

**Expected:** Booking form appears ✅

---

## Step 3: Book the Car
1. Fill booking details:
   ```
   From:        Vijayawada (auto-filled)
   To:          Mumbai (or any city)
   Start Date:  Tomorrow
   End Date:    Day after tomorrow
   ```
2. You'll see "Total Price" calculated
3. Click "Confirm & Book"

**Expected:** Confirmation page appears ✅
**NOT Expected:** Error "You must be logged in" ❌

---

## Step 4: View Your Booking
1. On confirmation page, click "Book Another Ride"
2. Click navbar "My Bookings"

**Expected:** Your new booking appears in the list ✅

---

## Step 5: Edit or Cancel Booking
In "My Bookings" page:
- Click "Edit" to change dates
- Click "Cancel" to cancel booking

**Expected:** Changes save immediately ✅

---

## Troubleshooting

### Problem: Error "You must be logged in"
**Fix:** This is FIXED! ✅ 
- The bug was that `userEmail` wasn't stored in localStorage
- All 4 fixes have been applied

**Try:**
1. Refresh page: F5
2. Clear browser cache: Ctrl+Shift+Delete
3. Try again

### Problem: Bookings not showing
**Solutions:**
1. Make sure you're on correct email
2. Check browser console for errors (F12)
3. Logout and login again

### Problem: App not loading
**Solutions:**
1. Check terminal for errors
2. App should be running at: http://localhost:5173
3. Terminal should show: "ready in XXX ms"

---

## Demo Users (Pre-created with Bookings)

### User 1: Raj Kumar ⭐ (Has existing bookings)
```
Email: raj@gmail.com
Password: raj123
Existing Bookings: Some demo bookings to see format
```

### User 2: Priya Singh (Has existing bookings)
```
Email: priya@gmail.com
Password: priya123
Existing Bookings: Demo bookings to compare
```

### User 3: Create Your Own
```
1. Click "Sign Up"
2. Fill all fields
3. Register and login
4. Book your first car!
```

---

## What's Available

### 4 Demo Vehicles
1. **Honda City** - ₹1500/day (Budget)
2. **Toyota Fortuner** - ₹3500/day (Premium SUV)
3. **Maruti Swift** - ₹1000/day (Economy)
4. **BMW X5** - ₹5000/day (Luxury)

### Features
- ✅ Book vehicles
- ✅ View your bookings
- ✅ Edit booking dates
- ✅ Cancel bookings
- ✅ Dark mode toggle
- ✅ Admin dashboard (for admin role)
- ✅ User registration
- ✅ Secure login
- ✅ Mobile responsive

---

## Expected Behavior

### Login Successfully
```
✅ Stored in localStorage:
   - token: "base64-encoded-token"
   - role: "USER"
   - userEmail: "raj@gmail.com"  ← KEY FIX!
```

### Book a Car
```
✅ Creates booking with:
   - userEmail: "raj@gmail.com"  ← YOUR EMAIL
   - vehicleId: 1
   - fromDate: "2025-11-15"
   - toDate: "2025-11-18"
   - totalFare: 4500
   - status: "CONFIRMED"
```

### View Bookings
```
✅ Filters by your email:
   bookings.filter(b => b.userEmail === "raj@gmail.com")
   
✅ Shows only YOUR bookings
```

---

## All Fixed Issues

| Issue | Before | After |
|-------|--------|-------|
| Booking error | "Must be logged in" ❌ | Booking succeeds ✅ |
| Email storage | Not stored ❌ | Stored in localStorage ✅ |
| My Bookings | Empty/wrong user ❌ | Shows your bookings ✅ |
| Page refresh | Lost login ❌ | Remembers login ✅ |
| Logout | Email remains ❌ | Email cleared ✅ |

---

## Terminal Commands

### If App Stopped (Restart)
```powershell
cd "c:\Users\Shashank\OneDrive\Desktop\cu\coding\JAVA Project\car-rental-management-system-main\frontend"
npm run dev
```

### To View Logs
```powershell
# In terminal where app is running
# Look for: "VITE v7.1.0 ready in XXX ms"
# Look for: "➜  Local:   http://localhost:5173/"
```

### To Stop App
```powershell
# In terminal where app is running
Ctrl + C
```

---

## ✅ You're All Set!

The app is now fully working with booking capability. 

**Next Step:** Open http://localhost:5173 and start booking! 🚗

---

**Need Help?**
- Check browser console: F12 → Console tab
- Check terminal for errors
- Review LOGIN_BOOKING_FIX.md for detailed explanation
- Check HOW_PROJECT_WORKS.md for architecture

🎉 **Happy Booking!**
