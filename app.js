(() => {
  "use strict";

  /* ---------------------------------------------------------
     Fallback minimal config if opened directly via file://
     --------------------------------------------------------- */
  const FALLBACK_CONFIG = {
    api: {
      forecast:
        "https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=temperature_2m,precipitation_probability,wind_speed_10m,weather_code,visibility&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto&forecast_days=10",
      airQuality:
        "https://air-quality-api.open-meteo.com/v1/air-quality?latitude={lat}&longitude={lon}&current=us_aqi,pm2_5",
      geocoding:
        "https://geocoding-api.open-meteo.com/v1/search?name={query}&count=6&language=en&format=json",
      reverseGeo:
        "https://api.bigdatacloud.net/data/reverse-geocode-client?latitude={lat}&longitude={lon}&localityLanguage=en",
      ipLocation:
        "https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=en",
    },
    wmoCodes: {
      0: { label: "Clear & Crisp", icon: "sun" },
      1: { label: "Mostly Sunny", icon: "sun" },
      2: { label: "Partly Cloudy", icon: "partly" },
      3: { label: "Overcast", "icon": "cloud" },
      45: { label: "Fog", icon: "fog" },
      51: { label: "Light Drizzle", icon: "rain" },
      61: { label: "Slight Rain", icon: "rain" },
      71: { label: "Light Snow", icon: "snow" },
      80: { label: "Passing Squalls", icon: "rain" },
      95: { label: "Thunderstorm", icon: "storm" },
    },
    cities: [
      {
        id: "sfo",
        name: "San Francisco, CA",
        shortName: "San Francisco",
        station: "KSFO",
        radarStation: "KMUX",
        radarRegion: "Northern California",
        timezone: "America/Los_Angeles",
        tzLabel: "PST",
        lat: 37.7749,
        lon: -122.4194,
        tempF: 61,
        feelsF: 59,
        highF: 64,
        lowF: 51,
        wmo: 2,
        summary: "Light coastal fog clearing by mid-morning; steady afternoon onshore breeze.",
        advisory: "Onshore Breeze Advisory",
        windDir: "NW",
        windMph: 14,
        gustMph: 21,
        pressureHpa: 1018,
        pressureTrend: "Rising steadily",
        humidity: 68,
        dewPointF: 50,
        visibilityMi: 10.0,
        ceilingFt: "2,800 ft",
        aqi: 28,
        pm25: 6.4,
        aqiSummary: "Clean marine air; ideal for prolonged outdoor exertion.",
        uv: 3,
        uvLabel: "Moderate",
        uvPeak: "12:30",
        sunrise: "07:22",
        sunset: "17:01",
        packing: "Light windbreaker",
        stormCells: [
          { id: "C-41", title: "Offshore Rain Band", dbz: "38 dBZ · Moderate", motion: "Moving NE 14 kt", x: 0.34, y: 0.58, rx: 64, ry: 26, rot: -0.35 },
        ],
        metar: [
          { code: "KSFO", name: "San Francisco Intl", wind: "NW 14 kt", meta: "1018 hPa · 10 mi" },
          { code: "KOAK", name: "Oakland Metro", wind: "WNW 11 kt", meta: "1018 hPa · 10 mi" },
          { code: "KSJC", name: "San Jose Mineta", wind: "NW 9 kt", meta: "1019 hPa · 10 mi" },
        ],
        daily: [{ day: "Today", date: "Dec 28", wmo: 2, precip: 10, lowF: 51, highF: 64 }],
        hourly: [
          { time: "09:00", tempF: 55, precip: 10, windMph: 9 },
          { time: "12:00", tempF: 58, precip: 10, windMph: 12 },
          { time: "15:00", tempF: 61, precip: 15, windMph: 14 },
          { time: "18:00", tempF: 64, precip: 12, windMph: 16 },
          { time: "21:00", tempF: 60, precip: 8, windMph: 11 },
          { time: "00:00", tempF: 54, precip: 5, windMph: 8 },
        ],
      },
    ],
  };

  /* ---------------------------------------------------------
     Application State
     --------------------------------------------------------- */
  const state = {
    config: null,
    cities: [],
    activeCityId: "sfo",
    activeView: "forecast",
    unit: localStorage.getItem("isobar_unit") || "F",
    theme: localStorage.getItem("isobar_theme") || "light",
    autoDetect: localStorage.getItem("isobar_autolocate") === "true",
    selectedDayIdx: 0,
    selectedHourIdx: 1,
    hourlyMetric: "temp",
    radarLayer: "precip",
    radarOffsetMin: 0,
    radarPlaying: true,
    radarZoom: 1.0,
    activeStormCellId: null,
    radarFocus: { dx: 0, dy: 0 },
    citySort: "default",
    cityFilter: "",
    locationMeta: { source: "none", place: "Not detected yet", lat: null, lon: null },
    rawJson: { forecast: null, aqi: null, location: null },
    activeJsonTab: "forecast",
    radarTimer: null,
    radarPhase: 0,
  };

  /* ---------------------------------------------------------
     Helpers: Formatting, Units, Icons & Safe HTML
     --------------------------------------------------------- */
  const $ = (id) => document.getElementById(id);

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fToDisplay(tempF) {
    const val = state.unit === "C" ? ((tempF - 32) * 5) / 9 : tempF;
    return `${Math.round(val)}°`;
  }

  function windDisplay(mph, dir = "") {
    const speed = state.unit === "C" ? `${Math.round(mph * 1.60934)} km/h` : `${Math.round(mph)} mph`;
    return dir ? `${dir}${speed}` : speed;
  }

  function visibilityDisplay(mi) {
    return state.unit === "C" ? `${(mi * 1.60934).toFixed(1)} km` : `${Number(mi).toFixed(1)} mi`;
  }

  function degToCompass(deg) {
    const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
    return dirs[Math.round((((deg % 360) + 360) % 360) / 22.5) % 16];
  }

  function formatCoords(lat, lon) {
    const ns = lat >= 0 ? "N" : "S";
    const ew = lon >= 0 ? "E" : "W";
    return `${Math.abs(lat).toFixed(2)}°${ns} ${Math.abs(lon).toFixed(2)}°${ew}`;
  }

  function getLocalClock(tz) {
    try {
      return new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: tz,
      }).format(new Date());
    } catch {
      return "12:00";
    }
  }

  function getWmoInfo(code) {
    const map = state.config.wmoCodes || FALLBACK_CONFIG.wmoCodes;
    return map[String(code)] || map[code] || { label: "Partly Cloudy", icon: "partly" };
  }

  function weatherSvg(type, size = 24) {
    const icons = {
      sun: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.
