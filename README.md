<div align="center">

# ✈️ SAFAR — Ultra-Luxury Worldwide Sanctuaries & Platform Governance
### *Next-Generation Cloud-Native Luxury Tourism, Multi-Tenant Hotelier Operations & Sovereign Platform Command*

[![Vercel Deployment](https://img.shields.io/badge/Vercel-Live%20Production-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://safar-world.vercel.app)
[![GraphQL](https://img.shields.io/badge/GraphQL-Apollo%20Server%204-E10098?style=for-the-badge&logo=graphql&logoColor=white)](https://safar-world.vercel.app/graphql)
[![React 18](https://img.shields.io/badge/React%2018-Vite%205-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![MongoDB Atlas](https://img.shields.io/badge/MongoDB-Atlas%20Cloud-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)
[![Zero Fraud Protocol](https://img.shields.io/badge/Zero%20Fraud-GSTIN%20%2B%20IFSC%20Audited-10B981?style=for-the-badge&logo=shield&logoColor=white)](#-zero-fraud-verification-protocol)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

<br/>

<!-- Typing SVG Header Animation -->
<a href="https://safar-world.vercel.app">
  <img src="https://readme-typing-svg.demolab.com?font=Cinzel&weight=700&size=28&duration=3000&pause=1000&color=D4AF37&center=true&vCenter=true&width=850&lines=WELCOME+TO+SAFAR+ULTRA-LUXURY+SANCTUARIES;EXPLORE+21+CURATED+DESTINATIONS+%26+420%2B+RESORTS;MULTI-TENANT+HOTELIER+DESK+%26+REAL-TIME+TREASURY;CENTRAL+SUPER+ADMIN+COMMAND+%26+LIVE+RADAR+TELEMETRY" alt="SAFAR Animated Typing Header" />
</a>

<br/><br/>

🌐 **Official Production Domain**: [https://safar-world.vercel.app](https://safar-world.vercel.app)  
🏨 **Hotel Partner & Super Admin Portal**: [https://safar-world.vercel.app/partner/login](https://safar-world.vercel.app/partner/login)  
📝 **Hotel Property Registration**: [https://safar-world.vercel.app/partner-register](https://safar-world.vercel.app/partner-register)  
🛰️ **Apollo GraphQL Engine Endpoint**: [https://safar-world.vercel.app/graphql](https://safar-world.vercel.app/graphql)  
🩺 **System Health & Telemetry**: [https://safar-world.vercel.app/api/health](https://safar-world.vercel.app/api/health)

<br/>

---

### 🌟 Cinematic Public Showcase
[![SAFAR Cinematic Showcase](screenshots/safar_hero_showcase.png)](https://safar-world.vercel.app)
*Cinematic Scroll Hero with Overwater Luxury Sanctuaries, Live Visitor Telemetry & 5-Second Pulsing Flight Path*

---

</div>

<br/>

## 🧭 Table of Contents

- [🏛️ Executive Architectural Overview](#️-executive-architectural-overview)
- [👥 Multi-Tenant Role Separation Matrix](#-multi-tenant-role-separation-matrix)
- [📸 Photographic Visual Tour](#-photographic-visual-tour)
  - [Part 1: The Public Guest Experience](#part-1-the-public-guest-experience)
  - [Part 2: Hotel Manager Operations Portal](#part-2-hotel-manager-operations-portal)
  - [Part 3: Super Admin Central Command Center](#part-3-super-admin-central-command-center)
- [🛡️ Zero-Fraud Verification Protocol](#️-zero-fraud-verification-protocol)
- [💳 Direct NPCI UPI & Hotel Treasury Engine](#-direct-npci-upi--hotel-treasury-engine)
- [📲 Direct WhatsApp App & Automated Dispatch](#-direct-whatsapp-app--automated-dispatch)
- [🏗️ System Architecture & Data Flow](#️-system-architecture--data-flow)
- [⚡ GraphQL Schema & Resolvers](#-graphql-schema--resolvers)
- [🛠️ Tech Stack Matrix](#️-tech-stack-matrix)
- [🚀 Local Development Quickstart](#-local-development-quickstart)
- [☁️ Cloud Deployment on Vercel](#️-cloud-deployment-on-vercel)
- [🔐 Security Policy & Zero-Leak Standards](#-security-policy--zero-leak-standards)
- [📄 License & Credits](#-license--credits)

<br/>

---

## 🏛️ Executive Architectural Overview

**SAFAR** is an enterprise-grade, ultra-luxury worldwide tourism and hospitality operating system. Unlike traditional tourism templates with hardcoded mockups, SAFAR is engineered from the ground up as a **tri-tier multi-tenant platform**:

1. **Client / Guest Experience Tier**: A cinematic, responsive web portal where affluent travelers explore 21 sovereign destinations, review 420+ authentic 5-star properties, configure multi-tier suite packages, and execute instantaneous zero-fee UPI reservations.
2. **Hotel Manager Operations Tier**: An isolated, private operating desk for registered property managers to control live suite inventories (`availableCount`, `isSoldOut`), adjust room multipliers, monitor authentic guest bookings with full dossiers, and manage custom UPI QR codes and verified RBI bank accounts.
3. **Super Admin Sovereign Command Tier**: An overarching platform governance center equipped with real-time website visitor telemetry radar, dynamic single-row **Destination Dropdown Filter**, new hotel approval/rejection gatekeeper, 1-click delisting/relisting engine, registered user directory, and platform-wide bookings ledger with CSV export.

<br/>

---

## 👥 Multi-Tenant Role Separation Matrix

SAFAR enforces strict cryptographic and database isolation via GraphQL authentication context. Each role operates within strict architectural boundaries:

| Dimension | VIP Guest (`user`) | Hotel Manager (`hotel_manager`) | Super Admin (`super_admin`) |
| :--- | :--- | :--- | :--- |
| **Portal Access** | Public website & checkout | `/partner/login` $\rightarrow$ Property Desk | `/partner/login` $\rightarrow$ Central Command |
| **Data Scope** | Own wishlist & booked vouchers | Assigned hotel property only | Entire global platform (421 hotels, 21 destinations) |
| **Suite Inventory** | Browse & book available suites | Increment/decrement suite count, toggle sold-out | Platform-wide oversight of 6,300+ luxury suites |
| **Financial Ledger** | Personal transaction history | Hotel-specific confirmed revenue & guest UTRs | Gross Platform Volume (GPV), settled revenue, CSV export |
| **Verification Gate** | Mobile & email verification | Submits Govt GSTIN, Manager ID, Banking coordinates | **Audits dossiers, 1-Click Approves / Rejects listings** |
| **Property Control** | Leaves verified stay reviews | Responds to guest reviews, manages photos | **1-Click Delists or Relists properties, Purges records** |
| **Live Telemetry** | View destination satellite weather | Isolated property performance stats | **Pulsing live radar with active user count on website** |
| **Destination Filter** | Public search & budget filters | Scoped to their hotel location | **Dynamic Dropdown scoping all platform metrics** |

<br/>

```mermaid
graph TD
    classDef superAdmin fill:#2A1B00,stroke:#D4AF37,stroke-width:2px,color:#FFF;
    classDef manager fill:#062B1D,stroke:#10B981,stroke-width:2px,color:#FFF;
    classDef guest fill:#1E293B,stroke:#64748B,stroke-width:2px,color:#FFF;
    classDef db fill:#022c22,stroke:#059669,stroke-width:2px,color:#FFF;

    SuperAdmin["👑 Super Admin Command Center<br/>(Full Platform Oversight)"]:::superAdmin
    Manager1["🏨 Manager: Taj Lake Palace<br/>(Isolated Hotel Scope)"]:::manager
    Manager2["🏨 Manager: Conrad Maldives<br/>(Isolated Hotel Scope)"]:::manager
    Guest["👤 VIP Traveler<br/>(Public Booking Scope)"]:::guest

    MongoDB[("🍃 MongoDB Atlas Cloud<br/>Multi-Tenant Collections")]:::db

    SuperAdmin -->|Audit & 1-Click Approve/Delist| MongoDB
    SuperAdmin -->|Dynamic Destination Filter & Telemetry| MongoDB
    Manager1 -->|Inventory Steppers & Payout Vault| MongoDB
    Manager2 -->|Inventory Steppers & Payout Vault| MongoDB
    Guest -->|Browse Packages & Direct UPI Booking| MongoDB
```

<br/>

---

## 📸 Photographic Visual Tour

### Part 1: The Public Guest Experience

<div align="center">

#### 1. 🌍 Curated Global Sanctuaries Grid
*Explore 21 world destinations backed by live GraphQL queries, satellite weather, local currency, and vector maps.*
<br/>
<img src="screenshots/safar_destinations_grid.png" alt="SAFAR Destinations Grid" width="95%" />

<br/><br/>

#### 2. 🏰 420+ Luxury Packages & Smart Budget Search
*Filter through curated vacation packages with dynamic tier pricing, amenities tags, and instant destination scoping.*
<br/>
<img src="screenshots/safar_packages_showcase.png" alt="SAFAR Luxury Packages Showcase" width="95%" />

<br/><br/>

#### 3. 🏝️ Deep Sanctuary Dossier & Suite Multipliers
*Inspect high-resolution galleries, local cuisines, seasonal recommendations, and multi-tier room configurations.*
<br/>
<img src="screenshots/safar_package_detail.png" alt="SAFAR Package Detail" width="95%" />

<br/><br/>

#### 4. 💳 Direct NPCI UPI & FamPay Checkout Modal
*Instant zero-fee settlement via dynamic QR code generation or direct UPI intent dispatch.*
<br/>
<img src="screenshots/safar_fampay_qr.png" alt="SAFAR FamPay UPI Modal" width="70%" />

<br/><br/>

#### 5. 🎉 Animated Green Tick Celebration & Automated Concierge
*Acoustic audio chime feedback on reservation completion with instant WhatsApp voucher delivery.*
<br/>
<img src="screenshots/safar_booking_confirmed.png" alt="SAFAR Booking Confirmed" width="90%" />

</div>

<br/>

---

### Part 2: Hotel Manager Operations Portal

<div align="center">

#### 1. 📝 Clean 4-Step Hotel Partner Registration
*Property managers submit official GSTIN, manager government ID, property website, and verified banking coordinates.*
<br/>
<img src="screenshots/safar_hotel_partner_registration.png" alt="SAFAR Hotel Partner Registration Wizard" width="95%" />

<br/><br/>

#### 2. 📊 Manager Command Desk & Authentic Property Metrics
*Clean luxury dashboard displaying 100% authentic ratings (0 reviews = 'New'), confirmed revenue, and active bookings.*
<br/>
<img src="screenshots/safar_hotel_manager_dashboard.png" alt="SAFAR Hotel Manager Dashboard" width="95%" />

<br/><br/>

#### 3. 🛏️ Live Suite Stock & Multiplier Pricing Steppers
*Increment or decrement available suites in real time, toggle sold-out statuses, and calculate suite multipliers.*
<br/>
<img src="screenshots/safar_hotel_manager_suites_inventory.png" alt="SAFAR Suite Inventory Steppers" width="95%" />

<br/><br/>

#### 4. 📋 Isolated Guest Reservations Ledger & Direct WhatsApp Calling
*Exclusively view reservations for the assigned property with 1-click native WhatsApp app dossier dispatch.*
<br/>
<img src="screenshots/safar_hotel_manager_guest_bookings.png" alt="SAFAR Guest Reservations Ledger" width="95%" />

<br/><br/>

#### 5. 🏛️ Hotel Treasury: Custom QR Upload & RBI Bank Verification
*Managers configure custom UPI QR codes, upload clear settlement images, and verify IFSC routing codes.*
<br/>
<img src="screenshots/safar_hotel_manager_payout_vault.png" alt="SAFAR Manager Payout Vault" width="95%" />

</div>

<br/>

---

### Part 3: Super Admin Central Command Center

<div align="center">

#### 1. 👑 Central Command Center with Destination Dropdown Filter (Global Overview)
*Overarching platform governance showing live active visitors radar, 421 listed hotels, 6,307 suites, and ₹127,790 volume.*
<br/>
<img src="screenshots/safar_super_admin_dropdown_overview.png" alt="SAFAR Super Admin Dropdown Overview" width="95%" />

<br/><br/>

#### 2. 📍 Dynamic Destination Scoping (Filtered to Maldives)
*Selecting any destination instantly recalculates all Platform KPIs (21 Hotels, 307 Suites, ₹97,584 GPV) and filters the directory.*
<br/>
<img src="screenshots/safar_super_admin_destination_telemetry.png" alt="SAFAR Super Admin Destination Scoping" width="95%" />

<br/><br/>

#### 3. ⏳ Hotel Partner Waiting List & Verification Gatekeeper
*Inspect newly registered properties with business license, manager identity documents, and execute 1-Click Approvals.*
<br/>
<img src="screenshots/safar_super_admin_approval_queue.png" alt="SAFAR Hotel Approval Queue" width="95%" />

<br/><br/>

#### 4. 🛡️ All Hotels Directory & 1-Click Delisting Engine
*Search across 421 hotels and instantly delist or relist properties from the public website with mandatory compliance logging.*
<br/>
<img src="screenshots/safar_super_admin_hotels_governance.png" alt="SAFAR Hotels Delisting Governance" width="95%" />

<br/><br/>

#### 5. 👥 Platform Users Directory (RBAC Segmentation)
*Search and audit all registered accounts filtered by role: Travelers, Hotel Managers, and Super Admins.*
<br/>
<img src="screenshots/safar_super_admin_users_directory.png" alt="SAFAR Registered Users Directory" width="95%" />

<br/><br/>

#### 6. 📜 Global Platform Bookings Feed & CSV Ledger Export
*Comprehensive audit log of every confirmed reservation across the world with 1-click corporate CSV export.*
<br/>
<img src="screenshots/safar_super_admin_bookings_feed.png" alt="SAFAR Global Bookings Feed" width="95%" />

</div>

<br/>

---

## 🛡️ Zero-Fraud Verification Protocol

SAFAR rejects fabricated credentials and enforces rigorous real-time algorithmic validation:

1. **Govt GSTIN Algorithmic Checksum (15-Character Rule)**:
   - Validates state code prefix (01-38), 10-character PAN syntax (`[A-Z]{5}[0-9]{4}[A-Z]{1}`), entity entity code `1-9/A-Z`, default `Z` character, and the official **Luhn Mod-36 Check Digit**.
   - Fake or malformed GSTIN numbers trigger immediate UI validation blocks.
2. **RBI Bank Account & IFSC Auditing**:
   - Validates official 11-character Indian Financial System Code syntax (`^[A-Z]{4}0[A-Z0-9]{6}$`).
   - Ensures the 5th character is strictly `0` as per Reserve Bank of India standards.
   - Audits bank account numbers against standard length requirements (9-18 digits).
3. **Manager Identity Verification**:
   - Mandatory document classification (Aadhaar Card, Passport, PAN Card, Voter ID, Driver License) with alphanumeric identity number validation.
4. **Zero Tolerance for Fake Numbers**:
   - Zero hardcoded simulations: visitor counts use heartbeat deduplication, hotel ratings display `New (0 reviews)` until genuine stays occur, and Gross Platform Volume excludes cancelled bookings.

<br/>

---

## 💳 Direct NPCI UPI & Hotel Treasury Engine

SAFAR implements a zero-merchant-fee direct settlement architecture:

```mermaid
sequenceDiagram
    autonumber
    actor Guest as 👤 VIP Guest
    participant Portal as 🖥️ SAFAR Checkout
    participant Treasury as 🏛️ Hotel Treasury Config
    participant Audio as 🔊 Web Audio API
    participant Apollo as ⚡ Apollo Server
    participant Manager as 🏨 Hotel Manager Desk

    Guest->>Portal: Selects Sanctuary & Suite Tier
    Portal->>Treasury: Checks Hotel Payment Preference
    alt Hotel Has Custom QR & Direct UPI
        Treasury-->>Portal: Returns Verified Hotel UPI & Bank Coordinates
        Portal->>Guest: Displays Hotel-Specific QR & Beneficiary Details
    else Platform Central Settlement
        Treasury-->>Portal: Returns Central Escrow UPI Coordinates
        Portal->>Guest: Displays Central SAFAR QR
    end
    Guest->>Portal: Scans QR & Confirms Payment with 12-digit UTR
    Portal->>Audio: Synthesizes Acoustic Brass Chime (523Hz -> 659Hz)
    Portal->>Portal: Renders Radial Green Tick Celebration
    Portal->>Apollo: Executes createBooking Mutation
    Apollo->>Manager: Logs Reservation in Manager's Isolated Ledger
    Apollo-->>Guest: Dispatches Digital Voucher via WhatsApp & Email
```

<br/>

---

## 📲 Direct WhatsApp App & Automated Dispatch

Unlike fragile web redirects that fail on desktops or prompt endless browser confirmations, SAFAR uses native protocol handlers:

- **Deep Link Protocol**: Uses `whatsapp://send?phone=...&text=...` ensuring the native WhatsApp application launches immediately on iOS, Android, macOS, and Windows.
- **Automated Dossier Formatting**: Encodes full reservation dossier:
  - Sanctuary Name & Destination
  - Booking Reference (`SFR-LEGACY-XXXX`)
  - Check-in & Check-out dates
  - Suite Tier & Occupancy
  - Settled Tariff & UTR verification code
- **Multi-Party Alerts**: Automated dispatch notifies both the traveler and the dedicated hotel manager simultaneously.

<br/>

---

## 🏗️ System Architecture & Data Flow

```mermaid
graph TD
    subgraph Frontend ["🖥️ Client Application (Vite 5 + React 18 SPA)"]
        SPA["React SPA (React Router v6)"]
        ApolloCl["Apollo Client (cache-and-network)"]
        TailwindCSS["Tailwind CSS Luxury Theme"]
        HUD["Telemetry HUD & Session Heartbeat"]
    end

    subgraph Serverless ["⚡ Backend Engine (Vercel Serverless / Node.js)"]
        VercelHandler["api/index.js Serverless Handler"]
        ApolloSrv["Apollo Server v4 GraphQL Engine"]
        RBAC["JWT & Role Authorization Guard"]
        Resolvers["GraphQL Resolvers & Business Logic"]
    end

    subgraph Database ["☁️ MongoDB Atlas Cloud Cluster"]
        ColUser[("users Collection")]
        ColPkg[("packages Collection")]
        ColDest[("destinations Collection")]
        ColBook[("bookings Collection")]
        ColRev[("reviews Collection")]
    end

    subgraph ThirdParty ["🌐 External Integrations"]
        OpenMeteo["Open-Meteo Satellite Weather"]
        RestCountries["REST Countries Sovereign API"]
        Leaflet["OpenStreetMap Interactive Tiles"]
        N8N["n8n Automated Webhook Services"]
    end

    SPA -->|GraphQL Queries & Mutations| ApolloCl
    ApolloCl -->|HTTP /graphql| VercelHandler
    VercelHandler --> ApolloSrv
    ApolloSrv --> RBAC
    RBAC --> Resolvers
    Resolvers --> ColUser
    Resolvers --> ColPkg
    Resolvers --> ColDest
    Resolvers --> ColBook
    Resolvers --> ColRev
    Resolvers --> N8N
    SPA --> OpenMeteo
    SPA --> RestCountries
    SPA --> Leaflet
    HUD -->|Heartbeat Ping| Resolvers
```

<br/>

---

## ⚡ GraphQL Schema & Resolvers

The backend exposes an enterprise GraphQL schema at `/graphql`:

### Core Governance Queries
```graphql
# Super Admin Telemetry with Dynamic Destination Scoping
query GetPlatformStats($destinationSlug: String) {
  getPlatformStats(destinationSlug: $destinationSlug) {
    liveActiveUsers
    totalUsers
    totalHotels
    approvedHotels
    pendingHotels
    delistedHotels
    totalRooms
    totalBookings
    totalRevenue
    destinations {
      slug
      name
      totalHotels
      liveHotels
      pendingHotels
      delistedHotels
      totalRooms
      totalBookings
      revenue
    }
  }
}

# Super Admin Directory with Destination Filter
query GetAllPlatformHotels($status: String, $search: String, $destinationSlug: String) {
  getAllPlatformHotels(status: $status, search: $search, destinationSlug: $destinationSlug) {
    id
    hotel
    destinationSlug
    price
    rating
    partnerStatus
    managerName
    managerPhone
  }
}
```

### Hotel Verification Mutation
```graphql
mutation VerifyHotelPartner($packageId: ID!, $status: String!, $reason: String) {
  verifyHotelPartner(packageId: $packageId, status: $status, reason: $reason) {
    id
    hotel
    partnerStatus
  }
}
```

<br/>

---

## 🛠️ Tech Stack Matrix

| Layer | Technologies | Architectural Purpose |
| :--- | :--- | :--- |
| **Frontend Framework** | React 18.3, Vite 5.4 | Ultra-fast Single Page Application with chunk-splitting |
| **Styling & Aesthetics** | Tailwind CSS v3.4, Lucide Icons | Luxury dark gold theme (`#D4AF37`), zero childish emojis |
| **GraphQL State** | Apollo Client 3.11, InMemoryCache | Real-time polling, `cache-and-network` fetch policy |
| **Backend Runtime** | Node.js, Express, Apollo Server 4 | Hybrid Serverless GraphQL engine running on Vercel & Node |
| **Database** | MongoDB Atlas, Mongoose 8.7 | Cloud-native multi-tenant document store with schema validation |
| **Security & Auth** | JWT, Bcrypt.js, RBAC Middleware | Cryptographic password hashing, token expiration, role isolation |
| **Payments** | Dynamic NPCI UPI QR Generator | Zero-gateway-margin instant settlements to verified bank accounts |
| **Integrations** | Leaflet, OpenStreetMap, Open-Meteo | Real-time interactive satellite mapping and meteorological feeds |
| **Automation** | n8n Webhook Service, Nodemailer | Automated multi-channel booking dispatches and voucher emailing |
| **Hosting** | Vercel Edge CDN + Serverless | Globally distributed CDN with automatic SSL and zero-downtime deploys |

<br/>

---

## 🚀 Local Development Quickstart

Follow these steps to run SAFAR locally:

### 1. Clone the Repository
```bash
git clone https://github.com/Atharv-design/tourism-website.git
cd tourism-website
```

### 2. Configure Environment Variables

**Server Environment (`server/.env`)**:
```env
PORT=4000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/safar_tourism?retryWrites=true&w=majority
JWT_SECRET=safar_ultra_luxury_jwt_secret_2026
NODE_ENV=development
SUPER_ADMIN_EMAIL=admin@safar.com
SUPER_ADMIN_PASSWORD=your_secure_password
```

**Client Environment (`client/.env`)**:
```env
VITE_GRAPHQL_URI=http://localhost:4000/graphql
```

### 3. Launch Backend Apollo Server
```bash
cd server
npm install
npm run seed       # Seeds 21 destinations and 420+ authentic packages
npm start          # Starts Apollo Server at http://localhost:4000/graphql
```

### 4. Launch Frontend Vite SPA
```bash
# In a new terminal window:
cd client
npm install
npm run dev        # Starts Vite Client at http://localhost:5175
```

Open `http://localhost:5175` in your browser!

<br/>

---

## ☁️ Cloud Deployment on Vercel

SAFAR is optimized for 1-click continuous deployment on **Vercel**:

1. **Serverless Monorepo Configuration (`vercel.json`)**:
   ```json
   {
     "version": 2,
     "buildCommand": "cd client && npm run build",
     "outputDirectory": "client/dist",
     "rewrites": [
       { "source": "/graphql", "destination": "/api/index" },
       { "source": "/api/(.*)", "destination": "/api/index" },
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```
2. **Vercel Production Environment Variables**:
   - `MONGODB_URI` $\rightarrow$ Production MongoDB Atlas connection string.
   - `JWT_SECRET` $\rightarrow$ Strong production cryptographic secret.
   - `NODE_ENV` $\rightarrow$ `production`.
3. **Live Production Domains**:
   - Primary: **[https://safar-world.vercel.app](https://safar-world.vercel.app)**
   - Mirror: **[https://safar-escapes.vercel.app](https://safar-escapes.vercel.app)**

<br/>

---

## 🔐 Security Policy & Zero-Leak Standards

- **Zero Credentials in Git**: All administrative seeds, private API keys, and sensitive environment variables are strictly ignored via `.gitignore`.
- **Role-Based Access Control**: All mutations and administrative queries verify role claims directly from authenticated JWT tokens.
- **Client Sanitization**: Passwords, hashes, and internal server errors are stripped before payloads leave the GraphQL resolver boundary.
- **Strict HTTPS & HSTS**: Enforced across all production endpoints via Vercel Edge SSL.

<br/>

---

## 📄 License & Credits

Distributed under the **MIT License**. See `LICENSE` for details.

Handcrafted with passion & precision by **[Atharva](https://github.com/Atharv-design)**  
*Next-Gen Luxury Hospitality Engineering • Sovereign Cloud Tourism*

<br/>

<div align="center">
  <b><a href="https://safar-world.vercel.app">Explore SAFAR Worldwide Live →</a></b>
</div>
