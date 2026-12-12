# Sarvam Haritham (സർവ്വം ഹരിതം)

**Sarvam Haritham** is a civic solid waste hotspot reporting and tracking platform built for **Chengannur Taluk, Alappuzha District, Kerala** (covering Chengannur Municipality and 11 Grama Panchayats).

## Key Features
- **Live Camera & GPS Evidence:** Captures waste dump photos directly through the live rear camera with verified IST timestamps and live browser GPS coordinates watermarked onto the image.
- **Interactive Hotspot Map:** Visualizes active and cleaned waste hotspots on OpenStreetMap with marker clustering and time/status filters.
- **Civic Rankings:** Highlights the daily most-reported district (IST) and the Top 3 Panchayats/Municipalities or Taluks by active and cleaned reports.
- **Location Auto-Detect & Kerala Directory:** Auto-detects the user's local body and provides a District → Taluk → Local Body directory across all 14 districts of Kerala.
- **Bilingual Support:** Full **English** and **മലയാളം (Malayalam)** interface.
- **Google Sign-In & Cleanup Tracking:** Citizens sign in with Google to track their submitted reports, while local civic administrators verify and mark hotspots as cleaned.

## Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env` in `apps/public-pwa` and `apps/admin-dashboard` using `.env.example`.
3. Run locally:
   ```bash
   npm run dev:public
   npm run dev:admin
   ```
