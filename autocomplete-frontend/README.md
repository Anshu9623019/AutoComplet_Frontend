# AutoComplete Frontend

React + Vite frontend for the Real-Time Autocomplete Service.

## Tech Stack
- React 18
- Vite 5
- React Router v6
- Axios
- CSS Modules

## Project Structure
```
src/
├── components/
│   ├── SearchBar.jsx        # Main search input + dropdown
│   ├── StatusBadge.jsx      # Backend health indicator
│   ├── StatsRow.jsx         # Live stats dashboard
│   └── HistoryChips.jsx     # Recent searches
├── hooks/
│   ├── useAutocomplete.js   # All search logic + state
│   └── useDebounce.js       # 150ms debounce hook
├── pages/
│   └── Home.jsx             # Main page
├── services/
│   └── api.js               # All backend API calls
└── App.jsx                  # Router
```

## Quick Start (Local Dev)

```bash
npm install
npm run dev
# Opens at http://localhost:3000
# Proxies /api/* to http://localhost:8081 automatically
```

Your Spring Boot backend must be running at port 8081.

## Connect to Your Backend

The Vite dev server proxies all `/api/*` requests to `http://localhost:8081`
automatically — no CORS issues during development.

For production, set the env variable:
```bash
cp .env.example .env
# Edit .env and set VITE_API_URL=https://your-backend-url.com/api/v1
```

## Backend Endpoints Used

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/v1/suggest?q={prefix}&limit={n}` | Fetch suggestions |
| POST | `/api/v1/select` | Record user selection (analytics) |
| GET | `/actuator/health` | Health check for status badge |

## Build for Production

```bash
npm run build
# Output in /dist — deploy to Vercel, Netlify, or serve via Spring Boot
```

## Deploy Options

### Option 1 — Serve via Spring Boot (Simplest)
```bash
npm run build
cp -r dist/* ../src/main/resources/static/
# Spring Boot now serves the frontend at http://localhost:8081
```

### Option 2 — Vercel (Recommended for separate deployment)
```bash
npm i -g vercel
vercel
# Set VITE_API_URL env var in Vercel dashboard
```

### Option 3 — Netlify
Drag and drop the `/dist` folder to Netlify dashboard.

## Add CORS to Spring Boot (required for separate deployment)

```java
@Configuration
public class CorsConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("https://your-frontend.vercel.app")
                .allowedMethods("GET", "POST");
    }
}
```

## Future Features (plug in here)
- `/dashboard` route → Analytics dashboard with Recharts
- `/trending` route → Real-time trending terms
- Personalized search → update `useAutocomplete.js` to pass userId
- Streaming AI suggestions → add streaming fetch in `api.js`
