# Travel100 — Luxury Tourism Management (MERN + Apollo GraphQL)

An ultra-luxury travel and tourism booking platform built with the modern **MERN Stack** powered by **Apollo GraphQL** (Apollo Server 4 + Apollo Client 3), **Google OAuth 2.0**, and **Strict Authentication Guard for Bookings**.

---

## 🌟 Key Features

- **Apollo GraphQL API**: Strongly typed queries and mutations with Apollo Server 4 on Express.
- **Apollo Client 3**: Normalized cache, reactive updates, and automatic JWT Authorization header injection.
- **Google OAuth Login**: One-click Google Sign-in alongside traditional email & password signup.
- **🔒 Strict Booking Guard**: Unauthenticated users cannot access booking pages or execute booking mutations. They are automatically prompted and redirected to login with their intended destination preserved.
- **10 Curated Destinations**: Goa, Bali, Dubai, Manali, Kashmir, Jaipur, Kerala, Ladakh, Maldives, and Paris — complete with places to visit, local cuisine, activities, and interactive Google Maps.
- **Dynamic Package Booking**: Room tiers (Standard, Royal Suite, Presidential Villa), date selector, live price calculation, guest counter, and instant tax invoice generation.
- **Customer Ledger**: "My Bookings" with invoice viewing and printing.
- **Zero PHP**: 100% migrated to Node.js & React.

---

## 🚀 Quick Start (Local Development)

### Prerequisites:
- **Node.js** (v18+)
- **MongoDB** (Local `mongod` or MongoDB Atlas URI)

### 1. Start MongoDB (if running locally):
```bash
& "C:\Program Files\MongoDB\Server\8.2\bin\mongod.exe" --dbpath "c:\Users\athar\tourism-management-website\data\db"
```

### 2. Start Apollo Server Backend:
```bash
cd server
npm start
# Server runs at http://localhost:4000/graphql
```

### 3. Start React Frontend (Apollo Client):
```bash
cd client
npm run dev
# Frontend runs at http://localhost:3000
```

---

## ☁️ Deployment Guide

### A. Database (MongoDB Atlas — Free)
1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and create a free M0 cluster.
2. In Network Access, allow access from anywhere (`0.0.0.0/0`).
3. Copy your connection string:
   `mongodb+srv://<username>:<password>@cluster0.mongodb.net/travel100?retryWrites=true&w=majority`
4. Set `MONGODB_URI` in your backend environment variables.
5. Run the seed script once to populate data:
   `node server/src/seeds/seedData.js`

### B. Backend Deployment (Render / Railway / Vercel)
1. Deploy `server/` to Render (Web Service) or Railway.
2. Set Environment Variables:
   - `MONGODB_URI`: Your MongoDB Atlas URI
   - `JWT_SECRET`: Random 32+ character string
   - `GOOGLE_CLIENT_ID`: Your Google OAuth Client ID
   - `PORT`: `4000` (or leave default for cloud provider)
3. Build command: `npm install`
4. Start command: `node src/server.js`

### C. Frontend Deployment (Vercel)
1. Import repository to [Vercel](https://vercel.com).
2. Set Root Directory to `client`.
3. Set Environment Variables:
   - `VITE_GRAPHQL_URI`: `https://<your-backend-host>/graphql`
   - `VITE_GOOGLE_CLIENT_ID`: `your-google-client-id.apps.googleusercontent.com`
4. Deploy! `client/vercel.json` ensures client-side routing works seamlessly.

---

## 🎨 Next Phase: UI & Color Palette Redesign
All theme colors and styling rules are centralized in:
- `client/src/index.css`
- `client/tailwind.config.js`

Colors can be adjusted with simple CSS variable or Tailwind token updates!
