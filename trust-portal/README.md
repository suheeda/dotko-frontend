# TrustIQ — B2B Trust Intelligence Portal

A clean, interview-ready React + Tailwind SaaS portal for assessing business creditworthiness via GST-based trade intelligence.

---

## 🚀 Quick Start

```bash
cd frontend
npm install
npm run dev
```

Then open **http://localhost:5173**

---

## 🏗 Folder Structure

```
frontend/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Badge.jsx            # Reusable risk/status badge
│   │   ├── GSTSearchBar.jsx     # Search input with GST validation
│   │   ├── Navbar.jsx           # Sticky top navigation
│   │   ├── ScoreRing.jsx        # SVG trust score ring
│   │   ├── StatCard.jsx         # KPI summary card
│   │   ├── SubmitTradeModal.jsx # Trade submission form/modal
│   │   └── TradeTable.jsx       # Trade history table
│   ├── data/
│   │   ├── dummyData.js         # Seed businesses + trades
│   │   └── trustEngine.js       # Score calculation logic
│   ├── pages/
│   │   ├── Landing.jsx          # Hero + CTA + features
│   │   ├── Dashboard.jsx        # Search + recent searches
│   │   ├── Report.jsx           # Full trust report (CORE)
│   │   └── NotFound.jsx         # 404 fallback
│   ├── App.jsx                  # Router setup
│   ├── firebase.js              # Firebase config (placeholder)
│   └── index.css                # Tailwind + custom animations
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

## 🧠 Trust Score Logic

| Condition                           | Impact  |
|-------------------------------------|---------|
| Start score                         | **100** |
| Trade status = `Unpaid`             | **-20** |
| Trade status = `Delayed`            | **-10** |
| `actualDays > creditDays` (Paid)    | **-5**  |
| No trades at all                    | **= 50** |
| Floor / Ceiling                     | 0 – 100 |

---

## 🔍 Demo GST Numbers

| GSTIN              | Business                  | Expected Risk |
|--------------------|---------------------------|---------------|
| `27AADCB2230M1ZP`  | Bharat Exports Pvt Ltd    | Medium        |
| `29ABCFM9634R1ZF`  | Meridian Tech Solutions   | Low           |
| `07AAHCS1429D1ZX`  | SwiftLogix India Ltd      | High          |
| `33AABCT3518Q1ZV`  | Coastal Agro Traders      | Medium (no trades → 50) |

---

## 🔥 Firebase Setup (optional)

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a project → Add web app
3. Copy config into `src/firebase.js`
4. Enable Firestore in test mode
5. Replace dummy data calls with Firestore helpers already written in `firebase.js`

---

## 🛠 Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **React Router 6**
- **Lucide React** (icons)
- **Firebase 10** (Firestore placeholder)

---

## ✅ Features

- [x] Landing page with hero, features, testimonials, CTA
- [x] GST search with format validation
- [x] Dashboard with stats + recent searches grid
- [x] Trust Report with score ring, breakdown, trade table
- [x] Payment health bar visualisation
- [x] Risk advisory section (Low / Medium / High)
- [x] Submit Trade modal with live score recalculation
- [x] Firebase Firestore helpers (plug & play)
- [x] Fully responsive · Clean SaaS UI
