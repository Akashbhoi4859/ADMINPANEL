# 🕶️ Aura Studio - Premium Modern Menswear Collective

Aura Studio is a high-end, full-stack e-commerce platform dedicated to modern menswear, architectural silhouettes, and premium textile engineering. Built with the MERN stack (MongoDB, Express, React, Node.js), it features a cinematic user experience, refined minimalist aesthetics, and a robust administrative core.

## 🎯 Vision
Aura Studio exists at the intersection of architectural discipline and creative chaos. We don't just sell clothes; we provide the components for a personal visual narrative through contemporary design and elite craftsmanship.

---

## ✨ Key Features

### 💎 Premium User Experience
- **Cinematic Hero Interface**: A high-impact, split-screen hero section with bold typography and smooth animations.
- **Architectural Browsing**: A refined collection page with advanced registry scanning (search/filters) and grid/list view modes.
- **Identity Sync**: User registration and login with a focus on membership "authentication" and private studio access.
- **The Staging Manifest**: A high-end shopping cart experience (The Bag) for staging and acquiring elite artifacts.
- **The Wishlist Vault**: Securely store priority artifacts for future acquisition.
- **Mobile Protocol**: A fully responsive, gesture-friendly mobile interface with a branded overlay menu.

### 🛡️ Administrative Command Center
- **The Control Dashboard**: Real-time sales analytics, member statistics, and inventory health reports.
- **Apparel Hub**: Comprehensive management for adding, editing, and indexing new clothing drops.
- **Shipment Logs**: End-to-end order tracking and status management (Pending → Shipped → Delivered).
- **Vogue Member Registry**: Management of authenticated subjects and user roles.

---

## 🛠️ Technology Stack

### Frontend (The Interface)
- **React.js (Vite)**: Core UI framework.
- **Tailwind CSS**: Utility-first styling with custom premium tokens.
- **Lucide / React Icons**: Minimalist iconography.
- **React Router**: Client-side navigation protocol.
- **Axios**: API communication layer.
- **Context API**: State management for Auth, Cart, and Wishlist.

### Backend (The Core)
- **Node.js & Express**: High-performance server architecture.
- **MongoDB & Mongoose**: Scalable document-based database and ODM.
- **JWT (JSON Web Tokens)**: Secure stateless authentication.
- **bcryptjs**: Industrial-grade password encryption.
- **CORS**: Secure cross-origin resource sharing.

---

## 📁 System Architecture

```
Aura Studio/
├── backend/
│   ├── index.js                # System Entry Point
│   ├── models/                 # Data Schemas (User, Book, Category, etc.)
│   ├── routes/                 # API Endpoints
│   ├── middleware/             # Auth & Error Handlers
│   └── scripts/                # Clothing Seed Protocols
│
└── frontend/
    ├── src/
    │   ├── components/         # Reusable UI Components
    │   ├── pages/              # Primary View Modules (Home, Books, About, etc.)
    │   ├── context/            # Global State Logic
    │   └── utils/              # API Instance & Helpers
    └── index.css               # Design System & Styling Tokens
```

---

## 🚀 Deployment & Initialization

### Prerequisites
- Node.js (v16+)
- MongoDB (Atlas or Local Instance)

### Installation Protocol

1. **Clone the Repository**
   ```bash
   git clone https://github.com/Meetpatel2511/Admin-panel-Final-Project.git
   cd "book store project"
   ```

2. **Backend Configuration**
   ```bash
   cd backend
   npm install
   # Create a .env file with MONGODB_URI, JWT_SECRET, and PORT
   ```

3. **Frontend Configuration**
   ```bash
   cd ../frontend
   npm install
   # Configure VITE_API_URL in .env if needed
   ```

4. **Seed the Collection**
   ```bash
   cd ../backend
   npm run seed # Seeds the database with premium clothing data
   ```

---

## 🔐 Default Access Credentials

After seeding, the system is initialized with:

**Admin Access:**
- Email: `admin@aurastudio.com`
- Password: `admin123`

**Member Access:**
- Email: `member@example.com`
- Password: `customer123`

---

## 🤝 Contribution & License
This project is part of a refined architectural study in e-commerce design. All rights reserved by Aura Studio Research Lab.

---

### / / AUTHENTICATION_STATUS: ACTIVE
### / / SYNC_PROTOCOL: COMPLETED_V9.0.4
