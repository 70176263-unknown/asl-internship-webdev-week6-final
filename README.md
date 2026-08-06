# ASL Internship - Week 5: Advanced React (Routing, Context API & Global State)

## Project Overview
This project is an advanced, multi-page **React Weather & Location Dashboard v2** built as part of Week 5 of the Advance Soft Logics (ASL) Remote Internship Program (Web Development Track).

The application extends Week 4 by incorporating client-side routing, global state management via the React Context API, dynamic route parameters, and client-side persistence.

---

## Technical Stack
* **Framework:** React 18 (via Vite)
* **Routing:** React Router v6 (`react-router-dom`)
* **State Management:** React Context API & `localStorage`
* **Icons:** Lucide React (`lucide-react`)
* **API Endpoints:** Open-Meteo Geocoding API & Open-Meteo Weather Forecast API

---

## Project Architecture & Directory Structure

```text
asl-internship-webdev-week5-hamza/
├── public/
├── src/
│   ├── context/
│   │   └── FavoritesContext.jsx  # Global state provider for saved cities & localStorage sync
│   ├── components/
│   │   └── Navbar.jsx            # Top navigation bar with active route highlighting
│   ├── pages/
│   │   ├── Home.jsx              # Search view & popular cities overview
│   │   ├── CityDetail.jsx        # Dynamic detail view (/city/:cityName) fetching weather details
│   │   ├── Favorites.jsx         # Saved favorites page consuming global Context
│   │   └── NotFound.jsx         # Catch-all 404 route component
│   ├── App.jsx                   # Primary router layout controller
│   ├── main.jsx                 # Application entry point
│   └── index.css                 # Global CSS rules
├── package.json
└── README.md