# GrowMate – AI-Powered Home Gardening Web Application

> **Tagline:** *"Grow Your Own Green World."*

GrowMate is a modern, responsive, and intelligent AI-powered home gardening platform engineered for beginners and urban gardeners. Designed as a real-world college DDAL project, GrowMate guides users through discovering suitable plants, scanning foliage for diseases using Google Gemini Vision AI, following automated care tasks, tracking growth trajectories, formulating organic soils, forecasting harvest dates, and getting answers from Sprout, an AI horticultural companion.

---

## 🌟 Key Features

1. **AI Plant Scanner (Signature Feature):**
   - Upload or take live photos with camera.
   - Real-time botanical diagnosis with Google Gemini Vision.
   - Identifies plant name, scientific Latin name, 0–100 health score, disease detection, pest symptoms, and organic remedies.
   - Preserves complete diagnostic history.

2. **Personalized Plant Recommendations:**
   - Filters by growing location (Balcony, Terrace, Indoor, Backyard), available space, daily sunlight hours, and city climate.
   - One-click **"Add to My Garden"** integration.

3. **User Dashboard:**
   - Real-time computed database statistics (Total Plants, Healthy Plants, Attention Required, Today's Tasks, Scans).
   - Interactive height progression chart powered by Recharts.
   - Quick-access tools suite.

4. **My Garden & Plant Detail:**
   - Search, filter by category (Vegetables, Herbs, Fruits, Flowers).
   - Individual detail view with full care history and photo gallery.
   - Edit and delete records with safety confirmation dialogs.

5. **Smart Care Scheduler:**
   - Daily and upcoming watering, fertilizing, pruning, and repotting checklists.
   - One-tap completion with celebratory confetti.
   - Reschedule dates and add custom tasks.

6. **Plant Growth Tracker:**
   - Weekly height logging and growth stage progression (Seedling → Vegetative → Flowering → Fruiting → Harvesting).
   - Side-by-side photographic transformation comparisons.

7. **Soil & Organic Fertilizer Assistant:**
   - Precise potting soil mix blueprints (Topsoil, Vermicompost, Cocopeat, Perlite).
   - Organic DIY fertilizer recipes (Banana peel potassium tea, eggshell calcium, neem cake).
   - Comprehensive nutrient deficiency diagnostic table.

8. **Harvest Predictor:**
   - Crop duration calculation based on planting date and microclimate.
   - Ripeness checklist and early morning harvesting best practices.

9. **AI Gardening Chatbot ("Sprout"):**
   - Empathetic AI horticultural assistant powered by Google Gemini.
   - Aware of your active garden plants for contextual guidance.

10. **Profile & Database Settings:**
    - Profile management and experience level selection.
    - Real-time Supabase PostgreSQL and Gemini API status indicators.

---

## 🛠️ Technology Stack

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS, Lucide React icons, React Router DOM, Recharts, Canvas-Confetti
- **Backend:** Node.js, Express.js, CORS, Multer, Dotenv
- **Artificial Intelligence:** Google Gemini API (`gemini-1.5-flash` / Gemini Vision)
- **Database & Auth:** Supabase PostgreSQL with Row Level Security (RLS) & local persistence adapter

---

## 🚀 Getting Started

### 1. Installation
Clone the repository and install all dependencies:
```bash
npm install
```

### 2. Environment Configuration
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Edit `.env` with your credentials:
```env
# Frontend Supabase Configuration
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key-here

# Backend Server Configuration
PORT=5000
NODE_ENV=development

# Google Gemini AI API Configuration (Backend)
# Get a free key at https://aistudio.google.com/
GEMINI_API_KEY=your-gemini-api-key-here
```

*(Note: If Supabase or Gemini keys are not yet provided, GrowMate automatically runs in resilient demonstration mode with local storage and built-in botanical diagnostic engine.)*

### 3. Supabase Database Setup
Open your Supabase SQL Editor and execute the schema located at:
`supabase/schema.sql`

This creates all required tables (`profiles`, `gardens`, `plants`, `plant_scans`, `care_schedules`, `growth_records`, `harvest_records`, `chat_history`), indexes, triggers, and Row Level Security (RLS) policies.

### 4. Running the Application
Start both the backend API server and the frontend client concurrently:
```bash
npm run dev
```

- **Frontend Client:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health
