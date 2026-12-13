# Sarvam Haritham (സർവ്വം ഹരിതം) 🌱

> **Civic Solid Waste Hotspot Reporting, Mapping & Ranking Platform for Kerala**

[![Kerala Civic Tech](https://img.shields.io/badge/Region-Alappuzha%20%7C%20Pathanamthitta%20%7C%20Idukki-2e7d32?style=flat-square)](https://github.com/sreedevrajendran/Sarvam-Haritham)
[![Bilingual](https://img.shields.io/badge/Language-English%20%7C%20%E0%B4%AE%E0%B4%B2%E0%B4%AF%E0%B4%BE%E0%B4%B3%E0%B4%82-1565c0?style=flat-square)](https://github.com/sreedevrajendran/Sarvam-Haritham)
[![Architecture](https://img.shields.io/badge/Architecture-Public%20PWA%20%2B%20Admin%20Dashboard-6a1b9a?style=flat-square)](https://github.com/sreedevrajendran/Sarvam-Haritham)

**Sarvam Haritham (സർവ്വം ഹരിതം)** is a bilingual civic solid waste hotspot reporting and tracking platform open for **Alappuzha, Pathanamthitta, and Idukki** districts in Kerala, featuring a complete **District → Taluk → Local Body** directory across all 14 districts of Kerala.

It empowers citizens to report waste hotspots in seconds with verified field evidence while giving local bodies clear visibility, rankings, and cleanup accountability.

---

## ✨ Key Features

- **📸 Live Camera & GPS Evidence:** Captures waste dump photos directly through the live rear camera with verified **IST timestamps** and live browser **GPS coordinates** automatically watermarked onto the image.
- **🗺️ Interactive Hotspot Map:** Visualizes active and cleaned waste hotspots on **OpenStreetMap** with marker clustering and time/status filters.
- **🏆 Civic Rankings:** Highlights the daily most-reported district (IST) and the **Top 3 Panchayats / Municipalities / Taluks** by active and cleaned reports.
- **📍 Location Auto-Detect & Kerala Directory:** Auto-detects the user's local body and provides a complete **District → Taluk → Local Body** directory across all 14 districts of Kerala.
- **🌐 Bilingual Support:** Full **English** and **മലയാളം (Malayalam)** interface for maximum community accessibility.
- **✅ Google Sign-In & Cleanup Tracking:** Citizens sign in with Google to track their submitted reports, while local civic administrators verify and mark hotspots as cleaned.

---

## 🏗️ Monorepo Structure

```text
├── apps/
│   ├── public-pwa/        # Citizen-facing Progressive Web App (reporting, map, rankings)
│   └── admin-dashboard/   # Civic administrator dashboard (verification & cleanup tracking)
├── packages/              # Shared utilities, types, and Kerala local body data
├── supabase/              # Database schema, migrations, and backend configuration
└── docs/                  # Project documentation
```

---

## 🚀 Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Configure `.env` in both `apps/public-pwa` and `apps/admin-dashboard` using their respective `.env.example` files.

### 3. Run Locally
```bash
# Start the citizen-facing Public PWA
npm run dev:public

# Start the Admin Dashboard
npm run dev:admin
```

### 4. Build & Typecheck
```bash
npm run typecheck
npm run build
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to open an issue or submit a pull request.
