# Gym Management System

Stack:
- React (frontend)
- Node.js + Express (backend)
- MongoDB

Run backend:
cd backend
npm install
node server.js

Run frontend:
cd frontend
npm install
npm start



Project Architecture
gym-management-system
│
├── backend
│   │
│   ├── config
│   │     db.js
│   │
│   ├── controllers
│   │     memberController.js
│   │     planController.js
│   │     paymentController.js
│   │
│   ├── models
│   │     Member.js
│   │     Plan.js
│   │     Payment.js
│   │
│   ├── routes
│   │     memberRoutes.js
│   │     planRoutes.js
│   │
│   ├── middleware
│   │     authMiddleware.js
│   │
│   ├── utils
│   │     logger.js
│   │
│   ├── server.js
│   └── package.json
│
├── frontend
│   │
│   ├── src
│   │   ├── components
│   │   │     Sidebar.js
│   │   │     Navbar.js
│   │   │     MemberTable.js
│   │   │
│   │   ├── pages
│   │   │     Dashboard.js
│   │   │     Members.js
│   │   │     Plans.js
│   │   │     Payments.js
│   │   │
│   │   ├── services
│   │   │     api.js
│   │   │
│   │   ├── hooks
│   │   │     useMembers.js
│   │   │
│   │   ├── theme
│   │   │     theme.js
│   │   │
│   │   └── App.js
│
└── package.json




v2.0
Folder Structure (Now Looks Professional)
frontend
│
src
│
├── pages
│   ├── Dashboard.js
│   └── Members.js
│
├── theme
│   └── theme.js
│
├── components
│   ├── Sidebar.js
│   └── Header.js
│
└── App.js

Later we will move sidebar + header to components (best practice).