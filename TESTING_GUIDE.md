# 🧪 DocMate Testing Guide

## Quick Testing Instructions

### Prerequisites
- MongoDB running on `mongodb://127.0.0.1:27017/docmate`
- Backend seeded with 12 doctors
- Both backend and frontend running

---

## 🚀 Start Both Servers

### Terminal 1: Backend
```bash
cd backend
npm run server
```
**Expected:** Server running on port 5000

### Terminal 2: Frontend
```bash
# In project root
npm run dev
```
**Expected:** Frontend running on port 5173

---

## ✅ Test Scenarios

### 1️⃣ **Test Registration**

**Steps:**
1. Open `http://localhost:5173`
2. Click "Create Account" button
3. Click "Sign up here"
4. Fill in:
   - Name: `Test User`
   - Email: `test@docmate.com`
   - Password: `test123`
5. Click "Create Account"

**Expected Result:**
- ✅ Redirected to home page
- ✅ Navbar shows profile icon (first letter of name)
- ✅ Token saved in localStorage
- ✅ Can see 8 doctors on home page

---

### 2️⃣ **Test Login**

**Steps:**
1. Logout if logged in
2. Click "Create Account" button
3. Already on login form
4. Fill in:
   - Email: `test@docmate.com`
   - Password: `test123`
5. Click "Login"

**Expected Result:**
- ✅ Redirected to home page
- ✅ Profile dropdown appears
- ✅ Token saved

---

### 3️⃣ **Test View Doctors**

**Steps:**
1. On home page, scroll to "Top Doctors to Book"
2. Click "All Doctors" in navbar
3. Click different speciality filters

**Expected Result:**
- ✅ Home shows 8 doctors
- ✅ All Doctors page shows 12 doctors
- ✅ Filters work correctly
- ✅ No broken images (fallback shows if image missing)

---

### 4️⃣ **Test Book Appointment**

**Steps:**
1. Go to "All Doctors"
2. Click on any doctor card
3. Select a date from the date buttons
4. Select a time slot
5. Click "Book an Appointment"

**Expected Result:**
- ✅ If not logged in: Redirected to login
- ✅ If logged in: Success message shown
- ✅ Redirected to "My Appointments"
- ✅ Appointment appears in list

---

### 5️⃣ **Test My Appointments**

**Steps:**
1. Book an appointment first
2. Click profile icon → "My Appointments"
3. View appointment details
4. Click "Cancel Appointment"
5. Confirm cancellation

**Expected Result:**
- ✅ Shows booked appointment with doctor details
- ✅ Shows date, time, and fee
- ✅ Cancel button works
- ✅ Cancelled appointment removed from list (or marked cancelled)

---

### 6️⃣ **Test My Profile**

**Steps:**
1. Click profile icon → "My Profile"
2. Click "Edit" button
3. Update:
   - Phone: `+91-9876543210`
   - Address: `123 Test Street, Mumbai`
   - Gender: `Male`
   - Birthday: `1990-01-01`
4. Click "Save Information"

**Expected Result:**
- ✅ Edit mode enables form fields
- ✅ Save button works
- ✅ Success message (or returns to view mode)
- ✅ Updated data persists after refresh

---

### 7️⃣ **Test Logout**

**Steps:**
1. Click profile icon → "Logout"

**Expected Result:**
- ✅ Redirected to home page
- ✅ Navbar shows "Create Account" button
- ✅ Profile icon disappears
- ✅ Cannot access My Profile or My Appointments (redirects to login)

---

## 🔍 Additional Tests

### **Test Protected Routes**

**Steps:**
1. Logout
2. Manually navigate to:
   - `http://localhost:5173/my-profile`
   - `http://localhost:5173/my-appointments`

**Expected Result:**
- ✅ Both routes redirect to login page

---

### **Test Slot Double-Booking Prevention**

**Steps:**
1. Login with User 1
2. Book appointment: Dr. Richard James, Tomorrow, 10:00 AM
3. Logout
4. Register/Login as User 2
5. Try to book same slot: Dr. Richard James, Tomorrow, 10:00 AM

**Expected Result:**
- ✅ Second user gets error: "This slot is already booked"

---

### **Test Data Persistence**

**Steps:**
1. Login
2. Book an appointment
3. Refresh the page (F5)
4. Check navbar and appointments

**Expected Result:**
- ✅ Still logged in after refresh
- ✅ Appointments still visible
- ✅ Token persists in localStorage

---

## 🐛 Common Issues & Solutions

### Issue 1: Backend Connection Error
**Error:** `Failed to fetch` or `Network Error`

**Solution:**
- Make sure backend is running on port 5000
- Check `.env` file has `VITE_BACKEND_URL=http://localhost:5000`
- Restart frontend dev server after changing `.env`

---

### Issue 2: No Doctors Showing
**Error:** Home page shows "No doctors available"

**Solution:**
- Make sure backend is seeded: `cd backend && npm run seed`
- Check MongoDB is running
- Check browser console for errors

---

### Issue 3: Login/Register Not Working
**Error:** "Invalid credentials" or registration fails

**Solution:**
- Check backend console for errors
- Make sure MongoDB connection is working
- Check user already exists (use different email)

---

### Issue 4: Protected Routes Not Working
**Error:** Can access My Profile without login

**Solution:**
- Check token exists in localStorage (open DevTools → Application → localStorage)
- Check ProtectedRoute component is wrapping the route in App.jsx

---

### Issue 5: Appointments Not Showing
**Error:** "No appointments found" after booking

**Solution:**
- Check backend console for booking errors
- Verify appointment created in MongoDB
- Try refreshing My Appointments page

---

## 📱 Browser DevTools Tips

### Check localStorage:
1. Open DevTools (F12)
2. Go to "Application" tab
3. Expand "Local Storage"
4. Click your localhost URL
5. Look for:
   - `docmate_token`
   - `docmate_user`

### Check Network Requests:
1. Open DevTools (F12)
2. Go to "Network" tab
3. Filter by "Fetch/XHR"
4. Perform action (login, book appointment)
5. Check request/response

### Check Console Errors:
1. Open DevTools (F12)
2. Go to "Console" tab
3. Look for red errors
4. Copy error messages for debugging

---

## ✅ Success Criteria

All tests pass if:
- ✅ User can register and login
- ✅ Doctors load from backend
- ✅ Appointments can be booked
- ✅ My Appointments shows booked appointments
- ✅ Profile can be updated
- ✅ Logout works correctly
- ✅ Protected routes redirect to login
- ✅ No console errors
- ✅ Data persists after refresh

---

## 🎉 If All Tests Pass

**Congratulations!** Your DocMate full-stack application is working correctly!

You now have:
- ✅ Complete MERN stack application
- ✅ Frontend-backend integration
- ✅ User authentication
- ✅ Doctor booking system
- ✅ Profile management
- ✅ Protected routes

---

**Happy Testing! 🚀**
