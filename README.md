# basic-ecommerce-app

**JRATS Studio — SDE Take-Home Assignment | Option 1: Easy Level**
**Submitted by:** Aayush Singh | aks.6358188317@gmail.com

---

## 🔗 Live Demo
- **Frontend:** https://basic-ecommerce-app.vercel.app
- **Backend API:** https://basic-ecommerce-app-api.onrender.com
- **API Health:** https://basic-ecommerce-app-api.onrender.com/

---

## 🔑 Credentials

### Admin
- Email: `admin@shop.com`
- Password: `admin123`

### Test User
- Email: `user@shop.com`
- Password: `user123`

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                     CLIENT (Browser)                     │
│              React.js + Context API + Axios             │
└──────────────────────┬──────────────────────────────────┘
                       │ HTTP/REST API
┌──────────────────────▼──────────────────────────────────┐
│                  BACKEND (Node.js)                       │
│         Express.js + JWT Auth + Middleware              │
│  Routes: /api/auth | /api/products | /api/orders        │
└──────────────────────┬──────────────────────────────────┘
                       │ SQL Queries (pg)
┌──────────────────────▼──────────────────────────────────┐
│               DATABASE (PostgreSQL)                      │
│         Supabase Free Tier | 4 Tables                   │
│      users | products | orders | order_items            │
└─────────────────────────────────────────────────────────┘
```

---

## 🗄️ Database Schema

```sql
-- Users Table
users (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(100) UNIQUE NOT NULL,
  password    VARCHAR(255) NOT NULL,        -- bcrypt hashed
  role        VARCHAR(20) DEFAULT 'user',   -- 'user' or 'admin'
  created_at  TIMESTAMP DEFAULT NOW()
)

-- Products Table
products (
  id          SERIAL PRIMARY KEY,
  name        VARCHAR(200) NOT NULL,
  description TEXT,
  price       DECIMAL(10,2) NOT NULL,
  image_url   VARCHAR(500),
  category    VARCHAR(100),
  stock       INTEGER DEFAULT 0,
  created_at  TIMESTAMP DEFAULT NOW()
)

-- Orders Table
orders (
  id           SERIAL PRIMARY KEY,
  user_id      INTEGER REFERENCES users(id),
  total_amount DECIMAL(10,2) NOT NULL,
  status       VARCHAR(50) DEFAULT 'placed',
  created_at   TIMESTAMP DEFAULT NOW()
)

-- Order Items Table
order_items (
  id          SERIAL PRIMARY KEY,
  order_id    INTEGER REFERENCES orders(id),
  product_id  INTEGER REFERENCES products(id),
  quantity    INTEGER NOT NULL,
  price       DECIMAL(10,2) NOT NULL
)
```

---

## 🚀 Features

### Storefront (Frontend)
- ✅ Responsive product listing with search & category filter
- ✅ Product detail page
- ✅ Shopping cart (client-side state with Context API)
- ✅ User authentication (Login / Register)
- ✅ Checkout simulation (records "order placed" event)
- ✅ Order history page
- ✅ Admin panel (add/delete products)

### Backend
- ✅ RESTful API with Express.js
- ✅ JWT-based authentication
- ✅ Role-based access (admin/user)
- ✅ Full CRUD for products
- ✅ Order placement with stock management (PostgreSQL transaction)
- ✅ Input validation & error handling

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |

### Products
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | /api/products | Public | Get all products |
| GET | /api/products/:id | Public | Get single product |
| POST | /api/products | Admin | Create product |
| PUT | /api/products/:id | Admin | Update product |
| DELETE | /api/products/:id | Admin | Delete product |

### Orders
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/orders | User | Place order |
| GET | /api/orders/my | User | Get my orders |
| GET | /api/orders/all | Admin | Get all orders |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js 18, React Router v6, Axios, Context API |
| Backend | Node.js, Express.js, JWT, bcryptjs |
| Database | PostgreSQL (Supabase free tier) |
| Deployment | Vercel (frontend), Render (backend) |

---

## ⚙️ Local Setup

### Prerequisites
- Node.js 18+
- PostgreSQL database (or Supabase account)

### Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your DATABASE_URL and JWT_SECRET

npm run dev
# Server runs on http://localhost:5000
```

### Frontend Setup
```bash
cd frontend
npm install

# Create .env file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

npm start
# App runs on http://localhost:3000
```

---

## 🌐 Deployment Guide

### Step 1: Database (Supabase - Free)
1. Go to supabase.com → New Project
2. Copy the **Connection String** (PostgreSQL URI)
3. The app auto-creates tables on first run

### Step 2: Backend (Render - Free)
1. Push code to GitHub
2. Go to render.com → New Web Service
3. Connect your GitHub repo → select `backend` folder
4. Set environment variables:
   - `DATABASE_URL` = Supabase connection string
   - `JWT_SECRET` = any random string
5. Deploy! Get your backend URL

### Step 3: Frontend (Vercel - Free)
1. Go to vercel.com → Import Project
2. Select your GitHub repo → set root to `frontend`
3. Add environment variable:
   - `REACT_APP_API_URL` = your Render backend URL + `/api`
4. Deploy! Get your frontend URL

### Step 4: Create Admin User
After deployment, register normally then run in Supabase SQL editor:
```sql
UPDATE users SET role='admin' WHERE email='your@email.com';
```

---

## 📁 Project Structure

```
ecommerce/
├── backend/
│   ├── src/
│   │   ├── index.js          # Express app entry
│   │   ├── db.js             # DB connection + schema init
│   │   ├── middleware/
│   │   │   └── auth.js       # JWT middleware
│   │   └── routes/
│   │       ├── auth.js       # Register/Login
│   │       ├── products.js   # Product CRUD
│   │       └── orders.js     # Order management
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── App.js            # Routes
    │   ├── api.js            # Axios API calls
    │   ├── context/
    │   │   ├── AuthContext.js
    │   │   └── CartContext.js
    │   ├── components/
    │   │   └── Navbar.js
    │   └── pages/
    │       ├── Home.js
    │       ├── ProductDetail.js
    │       ├── Cart.js
    │       ├── Checkout.js
    │       ├── Login.js
    │       ├── Register.js
    │       ├── Orders.js
    │       └── Admin.js
    ├── package.json
    └── .env.example
```
