# DocMate - Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
```
http://localhost:5173
```

## 📸 Optional: Add Professional Doctor Images

Place professional medical portrait images in:
```
src/assets/doctors/
```

Required filenames:
- `doctor1.png` through `doctor12.png`
- `hero-doctor.png`

**Important**: If images are not added, the app will use professional medical placeholder components. No broken images will appear.

## ✅ What Works Right Now

### Without Any Images
- ✅ All pages load correctly
- ✅ Professional fallback placeholders
- ✅ Full navigation
- ✅ Complete functionality
- ✅ Responsive design

### Pages Available
1. **Home** (`/`) - Hero, specialties, top doctors, CTA
2. **All Doctors** (`/doctors`) - Browse and filter doctors
3. **Doctor Details** (`/doctors/:id`) - Book appointments
4. **Login/Register** (`/login`) - User authentication
5. **My Profile** (`/my-profile`) - Manage profile (login required)
6. **My Appointments** (`/my-appointments`) - View bookings (login required)
7. **About** (`/about`) - Company information
8. **Contact** (`/contact`) - Contact details

### Key Features
- ✅ User authentication (localStorage)
- ✅ Book appointments
- ✅ Manage appointments
- ✅ Filter doctors by specialty
- ✅ Edit user profile
- ✅ Responsive design
- ✅ Professional UI

## 🎯 Test the App

1. **Browse doctors** - Click "All Doctors" or "Book Appointment"
2. **Filter by specialty** - Click any specialty in the sidebar
3. **View doctor details** - Click any doctor card
4. **Try to book** - Select date and time, click "Book an Appointment"
5. **Create account** - You'll be redirected to login
6. **Sign up** - Enter name, email, password
7. **Book appointment** - Return to doctor details and book
8. **View appointments** - Click profile dropdown → "My Appointments"
9. **Edit profile** - Click profile dropdown → "My Profile" → "Edit"
10. **Cancel appointment** - Go to My Appointments → "Cancel Appointment"

## 🏗️ Build for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

Preview production build:
```bash
npm run preview
```

## 📋 Project Structure

```
docmate/
├── src/
│   ├── assets/doctors/      # Place doctor images here
│   ├── components/          # Reusable UI components
│   ├── context/             # Global state (AppContext)
│   ├── data/                # Doctor data
│   ├── pages/               # Page components
│   ├── App.jsx              # Main app with routes
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── public/                  # Static assets
├── index.html               # HTML template
├── package.json             # Dependencies
├── tailwind.config.js       # Tailwind configuration
└── vite.config.js           # Vite configuration
```

## 🎨 Branding

- **Name**: DocMate
- **Tagline**: Book trusted doctors, anytime
- **Primary Color**: #5B6CFF (Blue)
- **Secondary Color**: #14B8A6 (Teal)

## 📝 Important Notes

### Data Persistence
- User data stored in localStorage
- Appointments stored in localStorage
- Data persists across page refreshes
- Logout clears user data

### Image Handling
- All images have error fallbacks
- Professional placeholder component
- No broken image icons
- App works perfectly without images

### Authentication
- Simple localStorage-based auth
- Protected routes redirect to login
- User state persists
- Ready for backend integration

## 🔧 Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#5B6CFF',
      // Change to your color
    },
  },
}
```

### Add More Doctors
Edit `src/data/doctors.js` and add doctor objects.

### Modify Pages
Edit files in `src/pages/` directory.

### Update Components
Edit files in `src/components/` directory.

## 🆘 Troubleshooting

### Port Already in Use
If port 5173 is in use, Vite will automatically use the next available port.

### Build Errors
Make sure all dependencies are installed:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Images Not Showing
This is expected if you haven't added images. The professional fallback component will display instead.

## 📧 Contact

- **Email**: support@docmate.com
- **Phone**: +91-98765-43210

---

**Ready to go!** Your professional doctor appointment booking platform is fully functional and ready to use.

Start with: `npm run dev`
