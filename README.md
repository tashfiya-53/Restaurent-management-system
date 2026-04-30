MernMeals — Restaurant Management System
Full-Stack Restaurant Management System built with MERN Stack
MongoDB • Express.js • React • Node.js • Tailwind CSS • JWT

Features
Customer: Registration & Login (JWT) · Menu Browsing with Filters · Online Food Ordering · Table Booking · Order Tracking · Profile Management
Admin: Dashboard with Stats · Menu Management (Add/Edit/Delete) · Order Status Management · Booking Management · User Management
UI/UX: Fully Responsive · Professional Food Theme · Toast Notifications · Smooth Animations · Dark Admin Panel

Tech Stack
Frontend: React.js · Tailwind CSS · React Router · Axios · Vite
Backend: Node.js · Express.js · MongoDB · Mongoose · JWT · Bcrypt.js
Tools: VS Code · GitHub · MongoDB Atlas

Quick Start
1. Clone & Install Backend
git clone: https://github.com/tashfiya-53/Restaurent-management-system.git
cd MernMeals/mernmeals-backend
npm install

2. Setup Environment
Create .env in mernmeals-backend/:
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/mernmeals
JWT_SECRET=your_secret_key_here
NODE_ENV=development

3. Run Backend
npm run dev

4. Install & Run Frontend (New Terminal)
cd MernMeals/mernmeals-frontend
npm install
npm run dev

5. Open Browser
Go to: http://localhost:5173

Default Admin Login
Email: admin@mernmeals.com
Password: admin123

21 menu items auto-seed on first run.

Project Structure

MernMeals/
├── mernmeals-backend/
│ ├── config/db.js
│ ├── models (User, MenuItem, Order, Booking)
│ ├── middleware/authMiddleware.js
│ ├── routes (auth, menu, orders, bookings, admin)
│ ├── utils/seedData.js
│ ├── .env
│ └── server.js
├── mernmeals-frontend/
│ ├── src/
│ │ ├── api/axios.js
│ │ ├── context (Auth, Cart, Toast)
│ │ ├── components (Navbar, Footer, Hero, MenuCard, etc.)
│ │ ├── pages (Home, Login, Register, Menu, Cart, Checkout, etc.)
│ │ └── pages/admin (Dashboard, MenuMgmt, OrderMgmt, BookingMgmt)
│ └── tailwind.config.js
└── README.md

API Endpoints
POST /api/auth/register → Register user
POST /api/auth/login → Login user
GET /api/auth/profile → Get profile (Auth)
PUT /api/auth/profile → Update profile (Auth)
GET /api/menu → Get all menu items
POST /api/menu → Add item (Admin)
PUT /api/menu/:id → Edit item (Admin)
DELETE /api/menu/:id → Delete item (Admin)
POST /api/orders → Place order (Auth)
GET /api/orders/my-orders → My orders (Auth)
PUT /api/orders/:id/status → Update status (Admin)
POST /api/bookings → Book table (Auth)
GET /api/bookings → All bookings (Admin)
PUT /api/bookings/:id/status → Update booking (Admin)
GET /api/admin/stats → Dashboard stats (Admin)


Made with love by MernMeals Team
