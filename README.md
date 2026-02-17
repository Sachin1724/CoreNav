# CoreNav - Advanced Drone E-Commerce Platform

CoreNav is a premium, high-performance e-commerce frontend for the "VIU ADVIK" drone fleet. It features a "Protech" aesthetic (Dark Mode + Neon Yellow) and a seamless, single-page application experience.

## 🚀 Features

### 1. **Protech Visual Identity**
- **Dark Mode First**: Deep black backgrounds with high-contrast white text and neon yellow accents.
- **Glassmorphism**: HUD-style borders and glass panels for a futuristic, technical look.
- **Micro-Interactions**: Smooth hover effects, card scaling, and interactive galleries.

### 2. **Product Catalog (`/products`)**
- **Dedicated Products Page**: Replaced inline sections with a full-featured catalog view.
- **Sidebar Filtering**: Filter drones by Category (Consumer vs. Enterprise) and Price.
- **Responsive Grid**: auto-adjusting layout for mobile and desktop.

### 3. **Product Detail Pages**
- **Deep Specifications**: Full technical breakdowns for each drone (Weight, Camera, Flight Time, AI, etc.).
- **Interactive Gallery**: Main hero image with a thumbnail strip for alternate angles and detail shots.
- **Seamless Navigation**: Click-through from catalog to details and back without page reloads.

### 4. **Enterprise & Service Views**
- **Live Tracking Dashboard**: Simulation of drone fleet tracking.
- **Enterprise Solutions**: Dedicated view for industrial applications.

## 🛠️ Tech Stack
- **Framework**: React + Vite
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Assets**: Custom generated 3D-style assets (saved in `public/assets`)

## 📦 Project Structure
```
src/
├── components/       # UI Components
│   ├── Navbar.tsx    # Main Navigation
│   ├── ProductCard.tsx # Reusable Drone Card
│   ├── ProductsPage.tsx # Catalog Grid + Sidebar
│   ├── ProductDetailPage.tsx # Individual Product View
│   └── ...
├── data/
│   └── products.ts   # Centralized Product Data Store
├── services/
│   └── geminiService.ts # Asset generation service
└── App.tsx           # Main Routing & Layout Logic
```

## 🔧 Setup & Run
1.  **Install Dependencies**:
    ```bash
    npm install
    ```
2.  **Run Development Server**:
    ```bash
    npm run dev
    ```
3.  **Build for Production**:
    ```bash
    npm run build
    ```

## 📝 Recent Updates
- **Refactor**: Moved product logic from Homepage to `ProductsPage`.
- **New Feature**: Added `ProductDetailPage` with dynamic routing.
- **Assets**: Integrated high-quality static assets for reliable loading.
- **Fix**: Resolved navigation and click-handler issues in the catalog.
