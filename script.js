/* =========================================================
   SKYPULSE WEATHER — MAIN JAVASCRIPT
   Implements all 5 WDT-2 PCIE-2 Compulsory Features:
   1. Form Validation (Register, Login, Contact)
   2. Light Mode / Dark Mode Toggle (with localStorage)
   3. Interactive Responsive Navigation Menu
   4. Image Slider & Gallery Lightbox Preview
   5. Global Search, Catalog Filter & Weather City Forecast
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initResponsiveNav();
  initSiteSearch();
  initWeatherDashboard();
  initSliders();
  initGalleryLightbox();
  initCatalogFilter();
  initPasswordToggles();
  initFormValidation();
});

/* =========================================================
   FEATURE 2: LIGHT MODE / DARK MODE
========================================================= */
function initThemeToggle() {
  const toggleBtn = document.getElementById("themeToggle");
  if (!toggleBtn) return;

  const applyTheme = (mode) => {
    const isDark = mode === "dark";
    document.body.classList.toggle("dark-mode", isDark);
    toggleBtn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
    toggleBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  };

  // Restore saved theme from localStorage
  const savedTheme = localStorage.getItem("skypulseTheme") || "light";
  applyTheme(savedTheme);

  toggleBtn.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-mode")
      ? "light"
      : "dark";
    localStorage.setItem("skypulseTheme", nextTheme);
    applyTheme(nextTheme);
  });
}

/* =========================================================
   FEATURE 3: INTERACTIVE NAVIGATION MENU
========================================================= */
function initResponsiveNav() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");
  if (!menuToggle || !navMenu) return;

  const setMenuOpen = (isOpen) => {
    navMenu.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  };

  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    setMenuOpen(!navMenu.classList.contains("open"));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("click", (e) => {
    if (
      navMenu.classList.contains("open") &&
      !navMenu.contains(e.target) &&
      e.target !== menuToggle
    ) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("open")) {
      setMenuOpen(false);
    }
  });
}

/* =========================================================
   FEATURE 5A: GLOBAL SITE SEARCH FUNCTIONALITY
========================================================= */
function initSiteSearch() {
  const searchInput = document.getElementById("siteSearchInput");
  const resultsBox = document.getElementById("searchResults");
  if (!searchInput || !resultsBox) return;

  const searchIndex = [
    {
      title: "Ahmedabad Weather Forecast",
      category: "City",
      desc: "31°C Clear & Sunny • 42% Humidity • UV Index 7",
      url: "index.html?city=Ahmedabad",
      keywords: "ahmedabad gujarat sunny clear warm weather"
    },
    {
      title: "Mumbai Weather Forecast",
      category: "City",
      desc: "28°C Coastal Showers • 79% Humidity • SW Breeze",
      url: "index.html?city=Mumbai",
      keywords: "mumbai maharashtra rain coastal humid showers"
    },
    {
      title: "New Delhi Weather Forecast",
      category: "City",
      desc: "22°C Morning Haze • AQI 164 • Cool Breeze",
      url: "index.html?city=Delhi",
      keywords: "delhi ncr haze mist air quality aqi"
    },
    {
      title: "Bengaluru Weather Forecast",
      category: "City",
      desc: "25°C Partly Cloudy • AQI 46 Good • Pleasant",
      url: "index.html?city=Bengaluru",
      keywords: "bengaluru bangalore karnataka cloudy pleasant"
    },
    {
      title: "Pune Weather Forecast",
      category: "City",
      desc: "27°C Mild & Clear • 48% Humidity",
      url: "index.html?city=Pune",
      keywords: "pune maharashtra mild sunny clear"
    },
    {
      title: "London Weather Forecast",
      category: "Global",
      desc: "11°C Overcast Drizzle • 84% Humidity",
      url: "index.html?city=London",
      keywords: "london uk rain drizzle cold overcast"
    },
    {
      title: "Tokyo Weather Forecast",
      category: "Global",
      desc: "15°C Crisp Clear Skies • AQI 32 Excellent",
      url: "index.html?city=Tokyo",
      keywords: "tokyo japan clear sunny crisp"
    },
    {
      title: "Forecasts & Severe Alerts",
      category: "Page",
      desc: "Browse regional city forecasts, UV advisories, and storm watches.",
      url: "forecast.html",
      keywords: "forecast alerts advisory uv storm heatwave"
    },
    {
      title: "Sky, Radar & Satellite Gallery",
      category: "Gallery",
      desc: "Inspect INSAT cloud cover, Doppler radar, and lightning imagery.",
      url: "gallery.html",
      keywords: "gallery radar satellite doppler lightning fog sunset"
    },
    {
      title: "Contact Weather Desk",
      category: "Page",
      desc: "Report local weather conditions or request custom storm alerts.",
      url: "contact.html",
      keywords: "contact helpdesk support report feedback"
    },
    {
      title: "Register for Weather Alerts",
      category: "Account",
      desc: "Create an account for daily forecast summaries and storm alerts.",
      url: "register.html",
      keywords: "register signup account alerts"
    },
    {
      title: "Member Login",
      category: "Account",
      desc: "Sign in to manage saved forecast cities and alert settings.",
      url: "login.html",
      keywords: "login signin account"
    }
  ];

  const renderResults = (query) => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      resultsBox.classList.remove("open");
      resultsBox.innerHTML = "";
      return;
    }

    const matches = searchIndex
      .filter((item) => {
        const haystack =
          `${item.title} ${item.category} ${item.desc} ${item.keywords}`.toLowerCase();
        return haystack.includes(trimmed);
      })
      .slice(0, 6);

    if (matches.length === 0) {
      resultsBox.innerHTML = `<div class="search-empty">No weather results found for "${escapeHtml(
        query.trim()
      )}".</div>`;
    } else {
      resultsBox.innerHTML = matches
        .map(
          (item) => `
          <a href="${item.url}" class="search-result-item">
            <div class="search-result-title">
              <span>${escapeHtml(item.title)}</span>
              <span class="search-result-cat">${escapeHtml(item.category)}</span>
            </div>
            <div class="search-result-desc">${escapeHtml(item.desc)}</div>
          </a>`
        )
        .join("");
    }
    resultsBox.classList.add("open");
  };

  searchInput.addEventListener("input", (e) => renderResults(e.target.value));
  searchInput.addEventListener("focus", (e) => {
    if (e.target.value.trim()) renderResults(e.target.value);
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrap")) {
      resultsBox.classList.remove("open");
    }
  });
}

/* =========================================================
   FEATURE 5B: LIVE WEATHER DASHBOARD & CITY SEARCH
========================================================= */
function initWeatherDashboard() {
  const dashboard = document.getElementById("weatherDashboard");
  if (!dashboard) return;

  const weatherData = {
    ahmedabad: {
      city: "Ahmedabad",
      region: "Gujarat, India",
      condition: "Clear & Sunny",
      icon: "☀️",
      tempC: 31,
      feelsC: 33,
      humidity: "42%",
      wind: "14 km/h NW",
      uv: "7 (High)",
      visibility: "10 km",
      pressure: "1012 hPa",
      aqi: "68 (Moderate)",
      hourly: [
        { time: "11 AM", icon: "☀️", tempC: 30 },
        { time: "1 PM", icon: "☀️", tempC: 33 },
        { time: "3 PM", icon: "🌤️", tempC: 34 },
        { time: "5 PM", icon: "🌤️", tempC: 31 },
        { time: "7 PM", icon: "🌙", tempC: 27 },
        { time: "9 PM", icon: "🌙", tempC: 24 }
      ],
      weekly: [
        { day: "Today", icon: "☀️", cond: "Sunny", minC: 20, maxC: 34 },
        { day: "Sat", icon: "☀️", cond: "Clear", minC: 19, maxC: 33 },
        { day: "Sun", icon: "🌤️", cond: "Partly Cloudy", minC: 20, maxC: 32 },
        { day: "Mon", icon: "☀️", cond: "Warm", minC: 21, maxC: 35 },
        { day: "Tue", icon: "🌤️", cond: "Breezy", minC: 20, maxC: 32 },
        { day: "Wed", icon: "☀️", cond: "Clear Sky", minC: 18, maxC: 31 },
        { day: "Thu", icon: "☀️", cond: "Sunny", minC: 19, maxC: 33 }
      ]
    },
    mumbai: {
      city: "Mumbai",
      region: "Maharashtra, India",
      condition: "Passing Coastal Showers",
      icon: "🌦️",
      tempC: 28,
      feelsC: 32,
      humidity: "79%",
      wind: "24 km/h SW",
      uv: "5 (Moderate)",
      visibility: "8 km",
      pressure: "1008 hPa",
      aqi: "54 (Satisfactory)",
      hourly: [
        { time: "11 AM", icon: "⛅", tempC: 28 },
        { time: "1 PM", icon: "🌦️", tempC: 29 },
        { time: "3 PM", icon: "🌧️", tempC: 27 },
        { time: "5 PM", icon: "🌦️", tempC: 27 },
        { time: "7 PM", icon: "☁️", tempC: 26 },
        { time: "9 PM", icon: "☁️", tempC: 25 }
      ],
      weekly: [
        { day: "Today", icon: "🌦️", cond: "Light Rain", minC: 24, maxC: 29 },
        { day: "Sat", icon: "⛈️", cond: "Showers", minC: 24, maxC: 28 },
        { day: "Sun", icon: "⛅", cond: "Humid", minC: 25, maxC: 30 },
        { day: "Mon", icon: "🌤️", cond: "Breezy", minC: 24, maxC: 30 },
        { day: "Tue", icon: "🌦️", cond: "Drizzle", minC: 23, maxC: 28 },
        { day: "Wed", icon: "⛅", cond: "Cloudy", minC: 24, maxC: 29 },
        { day: "Thu", icon: "☀️", cond: "Mostly Clear", minC: 24, maxC: 31 }
      ]
    },
    delhi: {
      city: "New Delhi",
      region: "Delhi NCR, India",
      condition: "Morning Mist & Haze",
      icon: "🌫️",
      tempC: 22,
      feelsC: 21,
      humidity: "58%",
      wind: "9 km/h W",
      uv: "4 (Moderate)",
      visibility: "4.5 km",
      pressure: "1016 hPa",
      aqi: "164 (Moderate-Poor)",
      hourly: [
        { time: "11 AM", icon: "🌫️", tempC: 20 },
        { time: "1 PM", icon: "🌤️", tempC: 23 },
        { time: "3 PM", icon: "☀️", tempC: 24 },
        { time: "5 PM", icon: "🌤️", tempC: 21 },
        { time: "7 PM", icon: "🌫️", tempC: 17 },
        { time: "9 PM", icon: "🌫️", tempC: 15 }
      ],
      weekly: [
        { day: "Today", icon: "🌫️", cond: "Hazy", minC: 11, maxC: 24 },
        { day: "Sat", icon: "🌤️", cond: "Mild", minC: 10, maxC: 23 },
        { day: "Sun", icon: "☀️", cond: "Clear", minC: 11, maxC: 24 },
        { day: "Mon", icon: "🌫️", cond: "Foggy AM", minC: 9, maxC: 22 },
        { day: "Tue", icon: "🌤️", cond: "Partly Sunny", minC: 10, maxC: 23 },
        { day: "Wed", icon: "☀️", cond: "Crisp", minC: 11, maxC: 25 },
        { day: "Thu", icon: "🌤️", cond: "Haze", minC: 12, maxC: 24 }
      ]
    },
    bengaluru: {
      city: "Bengaluru",
      region: "Karnataka, India",
      condition: "Partly Cloudy & Pleasant",
      icon: "⛅",
      tempC: 25,
      feelsC: 25,
      humidity: "54%",
      wind: "12 km/h E",
      uv: "6 (High)",
      visibility: "10 km",
      pressure: "1014 hPa",
      aqi: "46 (Good)",
      hourly: [
        { time: "11 AM", icon: "⛅", tempC: 24 },
        { time: "1 PM", icon: "🌤️", tempC: 26 },
        { time: "3 PM", icon: "⛅", tempC: 27 },
        { time: "5 PM", icon: "☁️", tempC: 24 },
        { time: "7 PM", icon: "🌙", tempC: 21 },
        { time: "9 PM", icon: "🌙", tempC: 19 }
      ],
      weekly: [
        { day: "Today", icon: "⛅", cond: "Pleasant", minC: 17, maxC: 27 },
        { day: "Sat", icon: "🌤️", cond: "Breezy", minC: 16, maxC: 27 },
        { day: "Sun", icon: "🌦️", cond: "Light Shower", minC: 17, maxC: 25 },
        { day: "Mon", icon: "⛅", cond: "Cloudy", minC: 17, maxC: 26 },
        { day: "Tue", icon: "☀️", cond: "Sunny", minC: 16, maxC: 28 },
        { day: "Wed", icon: "🌤️", cond: "Clear", minC: 17, maxC: 27 },
        { day: "Thu", icon: "⛅", cond: "Mild", minC: 17, maxC: 26 }
      ]
    },
    pune: {
      city: "Pune",
      region: "Maharashtra, India",
      condition: "Mild & Clear Sky",
      icon: "🌤️",
      tempC: 27,
      feelsC: 27,
      humidity: "48%",
      wind: "11 km/h WNW",
      uv: "6 (High)",
      visibility: "11 km",
      pressure: "1013 hPa",
      aqi: "58 (Satisfactory)",
      hourly: [
        { time: "11 AM", icon: "☀️", tempC: 26 },
        { time: "1 PM", icon: "🌤️", tempC: 28 },
        { time: "3 PM", icon: "🌤️", tempC: 29 },
        { time: "5 PM", icon: "☀️", tempC: 26 },
        { time: "7 PM", icon: "🌙", tempC: 21 },
        { time: "9 PM", icon: "🌙", tempC: 18 }
      ],
      weekly: [
        { day: "Today", icon: "🌤️", cond: "Mild", minC: 16, maxC: 29 },
        { day: "Sat", icon: "☀️", cond: "Sunny", minC: 15, maxC: 30 },
        { day: "Sun", icon: "☀️", cond: "Clear", minC: 16, maxC: 30 },
        { day: "Mon", icon: "⛅", cond: "Light Clouds", minC: 17, maxC: 28 },
        { day: "Tue", icon: "🌤️", cond: "Pleasant", minC: 16, maxC: 29 },
        { day: "Wed", icon: "☀️", cond: "Sunny", minC: 15, maxC: 30 },
        { day: "Thu", icon: "🌤️", cond: "Breezy", minC: 16, maxC: 28 }
      ]
    },
    london: {
      city: "London",
      region: "United Kingdom",
      condition: "Overcast & Light Drizzle",
      icon: "🌧️",
      tempC: 11,
      feelsC: 9,
      humidity: "84%",
      wind: "22 km/h WSW",
      uv: "2 (Low)",
      visibility: "7 km",
      pressure: "1004 hPa",
      aqi: "28 (Good)",
      hourly: [
        { time: "11 AM", icon: "☁️", tempC: 10 },
        { time: "1 PM", icon: "🌧️", tempC: 11 },
        { time: "3 PM", icon: "🌧️", tempC: 11 },
        { time: "5 PM", icon: "☁️", tempC: 9 },
        { time: "7 PM", icon: "☁️", tempC: 8 },
        { time: "9 PM", icon: "🌙", tempC: 7 }
      ],
      weekly: [
        { day: "Today", icon: "🌧️", cond: "Drizzle", minC: 6, maxC: 11 },
        { day: "Sat", icon: "☁️", cond: "Cloudy", minC: 5, maxC: 12 },
        { day: "Sun", icon: "🌦️", cond: "Showers", minC: 7, maxC: 12 },
        { day: "Mon", icon: "⛅", cond: "Breezy", minC: 6, maxC: 13 },
        { day: "Tue", icon: "☀️", cond: "Bright", minC: 5, maxC: 13 },
        { day: "Wed", icon: "🌧️", cond: "Rain", minC: 7, maxC: 11 },
        { day: "Thu", icon: "☁️", cond: "Overcast", minC: 6, maxC: 12 }
      ]
    },
    tokyo: {
      city: "Tokyo",
      region: "Japan",
      condition: "Crisp & Clear",
      icon: "☀️",
      tempC: 15,
      feelsC: 14,
      humidity: "45%",
      wind: "13 km/h N",
      uv: "4 (Moderate)",
      visibility: "14 km",
      pressure: "1019 hPa",
      aqi: "32 (Good)",
      hourly: [
        { time: "11 AM", icon: "☀️", tempC: 14 },
        { time: "1 PM", icon: "☀️", tempC: 16 },
        { time: "3 PM", icon: "🌤️", tempC: 16 },
        { time: "5 PM", icon: "🌙", tempC: 13 },
        { time: "7 PM", icon: "🌙", tempC: 11 },
        { time: "9 PM", icon: "🌙", tempC: 9 }
      ],
      weekly: [
        { day: "Today", icon: "☀️", cond: "Clear", minC: 8, maxC: 16 },
        { day: "Sat", icon: "🌤️", cond: "Sunny", minC: 7, maxC: 17 },
        { day: "Sun", icon: "⛅", cond: "Clouds", minC: 9, maxC: 15 },
        { day: "Mon", icon: "🌧️", cond: "Rain", minC: 8, maxC: 13 },
        { day: "Tue", icon: "☀️", cond: "Crisp", minC: 7, maxC: 16 },
        { day: "Wed", icon: "☀️", cond: "Sunny", minC: 8, maxC: 17 },
        { day: "Thu", icon: "🌤️", cond: "Mild", minC: 9, maxC: 16 }
      ]
    },
    "new york": {
      city: "New York",
      region: "United States",
      condition: "Cold Front & Light Snow",
      icon: "❄️",
      tempC: 4,
      feelsC: -1,
      humidity: "66%",
      wind: "28 km/h NW",
      uv: "2 (Low)",
      visibility: "9 km",
      pressure: "1011 hPa",
      aqi: "38 (Good)",
      hourly: [
        { time: "11 AM", icon: "❄️", tempC: 3 },
        { time: "1 PM", icon: "🌨️", tempC: 4 },
        { time: "3 PM", icon: "☁️", tempC: 4 },
        { time: "5 PM", icon: "☁️", tempC: 2 },
        { time: "7 PM", icon: "🌙", tempC: 0 },
        { time: "9 PM", icon: "🌙", tempC: -1 }
      ],
      weekly: [
        { day: "Today", icon: "❄️", cond: "Flurries", minC: -2, maxC: 4 },
        { day: "Sat", icon: "☀️", cond: "Brisk", minC: -3, maxC: 5 },
        { day: "Sun", icon: "🌤️", cond: "Chilly", minC: -1, maxC: 6 },
        { day: "Mon", icon: "☁️", cond: "Overcast", minC: 1, maxC: 7 },
        { day: "Tue", icon: "🌧️", cond: "Cold Rain", minC: 2, maxC: 8 },
        { day: "Wed", icon: "☀️", cond: "Clear", minC: 0, maxC: 6 },
        { day: "Thu", icon: "❄️", cond: "Snow Shower", minC: -2, maxC: 3 }
      ]
    }
  };

  let currentCityKey = "ahmedabad";
  let useFahrenheit = false;

  const formatTemp = (celsius) => {
    if (useFahrenheit) {
      return `${Math.round((celsius * 9) / 5 + 32)}°F`;
    }
    return `${celsius}°C`;
  };

  // Generate consistent fallback forecast for any custom city searched by the user
  const buildCustomCityForecast = (rawName) => {
    const cleanName = rawName.trim().replace(/\s+/g, " ");
    const formattedName = cleanName.replace(/\b\w/g, (ch) => ch.toUpperCase());
    const seed = cleanName
      .toLowerCase()
      .split("")
      .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const baseTemp = 18 + (seed % 16);
    const conditions = [
      { cond: "Partly Cloudy", icon: "⛅" },
      { cond: "Clear & Sunny", icon: "☀️" },
      { cond: "Light Breeze", icon: "🌤️" },
      { cond: "Scattered Showers", icon: "🌦️" }
    ];
    const pick = conditions[seed % conditions.length];

    return {
      city: formattedName,
      region: "Global Station",
      condition: pick.cond,
      icon: pick.icon,
      tempC: baseTemp,
      feelsC: baseTemp + 1,
      humidity: `${45 + (seed % 35)}%`,
      wind: `${10 + (seed % 16)} km/h W`,
      uv: `${3 + (seed % 6)} (Moderate)`,
      visibility: "10 km",
      pressure: `${1009 + (seed % 10)} hPa`,
      aqi: `${35 + (seed % 55)} (Good)`,
      hourly: [
        { time: "11 AM", icon: pick.icon, tempC: baseTemp - 1 },
        { time: "1 PM", icon: pick.icon, tempC: baseTemp + 1 },
        { time: "3 PM", icon: "🌤️", tempC: baseTemp + 2 },
        { time: "5 PM", icon: "🌤️", tempC: baseTemp },
        { time: "7 PM", icon: "🌙", tempC: baseTemp - 3 },
        { time: "9 PM", icon: "🌙", tempC: baseTemp - 5 }
      ],
      weekly: [
        { day: "Today", icon: pick.icon, cond: pick.cond, minC: baseTemp - 6, maxC: baseTemp + 2 },
        { day: "Sat", icon: "☀️", cond: "Sunny", minC: baseTemp - 5, maxC: baseTemp + 3 },
        { day: "Sun", icon: "🌤️", cond: "Mild", minC: baseTemp - 6, maxC: baseTemp + 1 },
        { day: "Mon", icon: "⛅", cond: "Cloudy", minC: baseTemp - 5, maxC: baseTemp },
        { day: "Tue", icon: "🌦️", cond: "Showers", minC: baseTemp - 7, maxC: baseTemp - 1 },
        { day: "Wed", icon: "🌤️", cond: "Clear", minC: baseTemp - 6, maxC: baseTemp + 2 },
        { day: "Thu", icon: "☀️", cond: "Sunny", minC: baseTemp - 5, maxC: baseTemp + 3 }
      ]
    };
  };

  const renderWeather = (cityQuery) => {
    const key = cityQuery.trim().toLowerCase();
    const record = weatherData[key] || buildCustomCityForecast(cityQuery);
    currentCityKey = key;

    document.getElementById("wxRegion").textContent = record.region;
    document.getElementById("wxCityName").textContent = record.city;
    document.getElementById("wxUpdated").textContent = `Updated Just Now • ${record.condition}`;
    document.getElementById("wxIcon").textContent = record.icon;
    document.getElementById("wxTemp").textContent = formatTemp(record.tempC);
    document.getElementById("wxFeelsLike").textContent = `Feels like ${formatTemp(record.feelsC)}`;
    document.getElementById("wxHumidity").textContent = record.humidity;
    document.getElementById("wxWind").textContent = record.wind;
    document.getElementById("wxUv").textContent = record.uv;
    document.getElementById("wxVisibility").textContent = record.visibility;
    document.getElementById("wxPressure").textContent = record.pressure;
    document.getElementById("wxAqi").textContent = record.aqi;

    const hourlyBox = document.getElementById("hourlyForecastList");
    hourlyBox.innerHTML = record.hourly
      .map(
        (h) => `
        <div class="hour-card">
          <div class="muted">${h.time}</div>
          <div class="hour-icon">${h.icon}</div>
          <strong>${formatTemp(h.tempC)}</strong>
        </div>`
      )
      .join("");

    const weeklyBox = document.getElementById("weeklyForecastList");
    weeklyBox.innerHTML = record.weekly
      .map(
        (w) => `
        <div class="week-row">
          <strong>${w.day}</strong>
          <span>${w.icon}</span>
          <span class="muted">${w.cond}</span>
          <span><strong>${formatTemp(w.maxC)}</strong> / ${formatTemp(w.minC)}</span>
        </div>`
      )
      .join("");

    document.querySelectorAll(".pill-btn").forEach((pill) => {
      pill.classList.toggle(
        "active",
        pill.dataset.city.toLowerCase() === key
      );
    });
  };

  // City Search Form
  const cityForm = document.getElementById("weatherCityForm");
  const cityInput = document.getElementById("weatherCityInput");
  const cityError = document.getElementById("citySearchError");

  if (cityForm && cityInput) {
    cityForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = cityInput.value.trim();
      if (val.length < 2) {
        cityError.textContent = "Please enter at least 2 characters for a city name.";
        return;
      }
      cityError.textContent = "";
      renderWeather(val);
    });
  }

  // Quick City Pills
  document.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (cityError) cityError.textContent = "";
      if (cityInput) cityInput.value = btn.dataset.city;
      renderWeather(btn.dataset.city);
    });
  });

  // °C / °F Unit Toggle
  const unitBtn = document.getElementById("unitToggle");
  if (unitBtn) {
    unitBtn.addEventListener("click", () => {
      useFahrenheit = !useFahrenheit;
      unitBtn.textContent = useFahrenheit ? "Showing °F (Switch °C)" : "°C / °F";
      renderWeather(currentCityKey);
    });
  }

  // Load city from URL query parameter (e.g. index.html?city=Mumbai)
  const params = new URLSearchParams(window.location.search);
  const initialCity = params.get("city") || "Ahmedabad";
  if (cityInput && params.get("city")) {
    cityInput.value = initialCity;
  }
  renderWeather(initialCity);
}

/* =========================================================
   FEATURE 4A: IMAGE SLIDER
========================================================= */
function initSliders() {
  const sliders = document.querySelectorAll("[data-slider]");
  sliders.forEach((slider) => {
    const slides = Array.from(slider.querySelectorAll(".slide"));
    const prevBtn = slider.querySelector(".slider-btn.prev");
    const nextBtn = slider.querySelector(".slider-btn.next");
    const dotsWrap = slider.querySelector(".slider-dots");
    if (slides.length === 0) return;

    let current = 0;
    let timer = null;

    if (dotsWrap) {
      dotsWrap.innerHTML = slides
        .map(
          (_, idx) =>
            `<button type="button" class="slider-dot${
              idx === 0 ? " active" : ""
            }" aria-label="Go to slide ${idx + 1}"></button>`
        )
        .join("");
    }

    const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll(".slider-dot")) : [];

    const showSlide = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
      dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
    };

    const startAuto = () => {
      stopAuto();
      timer = setInterval(() => showSlide(current + 1), 4500);
    };

    const stopAuto = () => {
      if (timer) clearInterval(timer);
    };

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        showSlide(current - 1);
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        showSlide(current + 1);
        startAuto();
      });
    }

    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        showSlide(idx);
        startAuto();
      });
    });

    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);

    showSlide(0);
    startAuto();
  });
}

/* =========================================================
   FEATURE 4B: GALLERY LIGHTBOX LARGE PREVIEW
========================================================= */
function initGalleryLightbox() {
  const modal = document.getElementById("lightboxModal");
  if (!modal) return;

  const modalImg = document.getElementById("lightboxImg");
  const modalTitle = document.getElementById("lightboxTitle");
  const modalDesc = document.getElementById("lightboxDesc");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  const previewItems = Array.from(
    document.querySelectorAll("[data-lightbox], .slide img[data-preview]")
  );
  if (previewItems.length === 0) return;

  let activeIndex = 0;

  const openModal = (index) => {
    activeIndex = (index + previewItems.length) % previewItems.length;
    const imgEl = previewItems[activeIndex];
    modalImg.src = imgEl.getAttribute("src");
    modalImg.alt = imgEl.getAttribute("alt") || "Weather Preview";
    modalTitle.textContent =
      imgEl.dataset.title || imgEl.getAttribute("alt") || "Weather Preview";
    modalDesc.textContent =
      imgEl.dataset.desc || imgEl.dataset.preview || "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  previewItems.forEach((imgEl, idx) => {
    imgEl.addEventListener("click", () => openModal(idx));
  });

  closeBtn.addEventListener("click", closeModal);
  prevBtn.addEventListener("click", () => openModal(activeIndex - 1));
  nextBtn.addEventListener("click", () => openModal(activeIndex + 1));

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") openModal(activeIndex - 1);
    if (e.key === "ArrowRight") openModal(activeIndex + 1);
  });
}

/* =========================================================
   FEATURE 5C: CATALOG & GALLERY FILTER SEARCH
========================================================= */
function initCatalogFilter() {
  const grid = document.getElementById("catalogGrid");
  const searchInput = document.getElementById("catalogSearch");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const emptyMsg = document.getElementById("catalogEmptyMsg");
  if (!grid) return;

  const cards = Array.from(grid.querySelectorAll(".catalog-card"));
  let activeCategory = "all";

  const applyFilter = () => {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    cards.forEach((card) => {
      const cat = card.dataset.category || "";
      const searchable = `${card.textContent} ${card.dataset.search || ""}`.toLowerCase();
      const matchesCat = activeCategory === "all" || cat === activeCategory;
      const matchesQuery = !query || searchable.includes(query);
      const show = matchesCat && matchesQuery;

      card.style.display = show ? "" : "none";
      if (show) visibleCount++;
    });

    if (emptyMsg) {
      emptyMsg.hidden = visibleCount > 0;
    }
  };

  if (searchInput) {
    searchInput.addEventListener("input", applyFilter);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.filter || "all";
      applyFilter();
    });
  });
}

/* =========================================================
   PASSWORD SHOW / HIDE HELPER
========================================================= */
function initPasswordToggles() {
  document.querySelectorAll(".toggle-pass").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const isHidden = target.type === "password";
      target.type = isHidden ? "text" : "password";
      btn.textContent = isHidden ? "Hide" : "Show";
    });
  });
}

/* =========================================================
   FEATURE 1: FORM VALIDATION (REGISTER, LOGIN, CONTACT)
========================================================= */
function initFormValidation() {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const mobileRegex = /^[6-9]\d{9}$/;
  const strongPassRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

  const setFieldState = (input, errorText) => {
    const group = input.closest(".form-group");
    if (!group) return !errorText;
    const errorEl = group.querySelector(".error-msg");
    if (errorEl) errorEl.textContent = errorText;

    group.classList.toggle("invalid", Boolean(errorText));
    group.classList.toggle("valid", !errorText);
    return !errorText;
  };

  const setStatus = (el, type, message) => {
    if (!el) return;
    el.className = `form-status ${type}`;
    el.textContent = message;
  };

  // 1. Registration Form Validation
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    const nameInput = document.getElementById("regName");
    const emailInput = document.getElementById("regEmail");
    const mobileInput = document.getElementById("regMobile");
    const cityInput = document.getElementById("regCity");
    const passInput = document.getElementById("regPassword");
    const confirmInput = document.getElementById("regConfirmPassword");
    const termsInput = document.getElementById("regTerms");
    const statusBox = document.getElementById("registerSuccess");

    const validators = {
      regName: () =>
        nameInput.value.trim().length >= 3
          ? setFieldState(nameInput, "")
          : setFieldState(nameInput, "Full name is required (at least 3 characters)."),
      regEmail: () =>
        emailRegex.test(emailInput.value.trim())
          ? setFieldState(emailInput, "")
          : setFieldState(emailInput, "Please enter a valid email address."),
      regMobile: () =>
        mobileRegex.test(mobileInput.value.trim())
          ? setFieldState(mobileInput, "")
          : setFieldState(mobileInput, "Enter a valid 10-digit mobile number starting with 6-9."),
      regCity: () =>
        cityInput.value.trim().length >= 2
          ? setFieldState(cityInput, "")
          : setFieldState(cityInput, "Please enter your preferred forecast city."),
      regPassword: () =>
        strongPassRegex.test(passInput.value)
          ? setFieldState(passInput, "")
          : setFieldState(
              passInput,
              "Password must be 8+ chars with uppercase, lowercase, number, and symbol."
            ),
      regConfirmPassword: () => {
        if (!confirmInput.value) {
          return setFieldState(confirmInput, "Please confirm your password.");
        }
        return confirmInput.value === passInput.value
          ? setFieldState(confirmInput, "")
          : setFieldState(confirmInput, "Passwords do not match.");
      },
      regTerms: () =>
        termsInput.checked
          ? setFieldState(termsInput, "")
          : setFieldState(termsInput, "You must accept the weather alert terms to continue.")
    };

    [nameInput, emailInput, mobileInput, cityInput, passInput, confirmInput].forEach((el) => {
      el.addEventListener("input", () => {
        validators[el.id]();
        if (el === passInput && confirmInput.value) validators.regConfirmPassword();
      });
    });
    termsInput.addEventListener("change", validators.regTerms);

    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const allValid = Object.values(validators).every((fn) => fn());
      if (!allValid) {
        setStatus(statusBox, "error", "Please fix the highlighted errors before registering.");
        return;
      }

      setStatus(
        statusBox,
        "success",
        `Account created for ${nameInput.value.trim()}! Daily weather alerts enabled for ${cityInput.value.trim()}.`
      );
      registerForm.reset();
      registerForm.querySelectorAll(".form-group").forEach((g) => g.classList.remove("valid"));
    });
  }

  // 2. Login Form Validation
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    const emailInput = document.getElementById("loginEmail");
    const passInput = document.getElementById("loginPassword");
    const statusBox = document.getElementById("loginSuccess");

    const validateEmail = () =>
      emailRegex.test(emailInput.value.trim())
        ? setFieldState(emailInput, "")
        : setFieldState(emailInput, "Enter a valid registered email address.");

    const validatePass = () =>
      passInput.value.length >= 8
        ? setFieldState(passInput, "")
        : setFieldState(passInput, "Password must be at least 8 characters long.");

    emailInput.addEventListener("input", validateEmail);
    passInput.addEventListener("input", validatePass);

    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const okEmail = validateEmail();
      const okPass = validatePass();
      if (!okEmail || !okPass) {
        setStatus(statusBox, "error", "Please enter a valid email and password.");
        return;
      }

      setStatus(
        statusBox,
        "success",
        `Welcome back, ${emailInput.value.trim()}! Your saved weather cities are ready.`
      );
      loginForm.reset();
      loginForm.querySelectorAll(".form-group").forEach((g) => g.classList.remove("valid"));
    });
  }

  // 3. Contact Form Validation
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const mobileInput = document.getElementById("contactMobile");
    const subjectInput = document.getElementById("contactSubject");
    const messageInput = document.getElementById("contactMessage");
    const statusBox = document.getElementById("contactSuccess");

    const validators = {
      contactName: () =>
        nameInput.value.trim().length >= 3
          ? setFieldState(nameInput, "")
          : setFieldState(nameInput, "Full name is required (at least 3 characters)."),
      contactEmail: () =>
        emailRegex.test(emailInput.value.trim())
          ? setFieldState(emailInput, "")
          : setFieldState(emailInput, "Please enter a valid email address."),
      contactMobile: () =>
        mobileRegex.test(mobileInput.value.trim())
          ? setFieldState(mobileInput, "")
          : setFieldState(mobileInput, "Enter a valid 10-digit mobile number starting with 6-9."),
      contactSubject: () =>
        subjectInput.value.trim().length >= 3
          ? setFieldState(subjectInput, "")
          : setFieldState(subjectInput, "Please specify a city or inquiry topic."),
      contactMessage: () =>
        messageInput.value.trim().length >= 10
          ? setFieldState(messageInput, "")
          : setFieldState(messageInput, "Message must be at least 10 characters long.")
    };

    [nameInput, emailInput, mobileInput, subjectInput, messageInput].forEach((el) => {
      el.addEventListener("input", () => validators[el.id]());
    });

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const allValid = Object.values(validators).every((fn) => fn());
      if (!allValid) {
        setStatus(statusBox, "error", "Please complete all required fields accurately.");
        return;
      }

      setStatus(
        statusBox,
        "success",
        `Thank you, ${nameInput.value.trim()}! Your weather report for "${subjectInput.value.trim()}" has been received.`
      );
      contactForm.reset();
      contactForm.querySelectorAll(".form-group").forEach((g) => g.classList.remove("valid"));
    });
  }
}

/* =========================================================
   UTILITY: HTML ESCAPING FOR SEARCH RESULTS
========================================================= */
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
