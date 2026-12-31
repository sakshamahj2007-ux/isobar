// Extracted inline script 1

    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            display: ['"Space Grotesk"', 'sans-serif'],
            sans: ['"Instrument Sans"', 'sans-serif'],
            mono: ['"Space Mono"', 'monospace'],
          },
          colors: {
            primary: '#7B1318',
            'primary-container': '#9B2C2C',
            secondary: '#3B6090',
            'secondary-container': '#D4E3FF',
            tertiary: '#004548',
            'tertiary-container': '#A7EFF3',
            success: '#1E6B45',
            warning: '#A85506',
            danger: '#BA1A1A',
            bg: '#F9F7F7',
            surface: '#FFF8F7',
            tile: '#FFF0EF',
            ink: '#241918',
            muted: '#574140',
            outline: '#8B716F',
            'outline-var': '#DFBFBD',
          },
        },
      },
    };
  

// Extracted inline script 2

    /*************************************************************************
     * 1. BASELINE FALLBACK DATA (Instant first paint)
     *************************************************************************/
    const BASELINE_CITIES = [
      {
        id: 'sfo', name: 'San Francisco, CA', shortName: 'San Francisco', icao: 'KSFO',
        timezone: 'America/Los_Angeles', tzLabel: 'PST', lat: 37.7749, lon: -122.4194,
        tempF: 61, feelsF: 59, highF: 64, lowF: 51, condition: 'Partly Cloudy', wmo: 2,
        briefing: 'Light coastal fog clearing by mid-morning; steady afternoon onshore breeze.',
        advisory: 'Onshore Breeze Advisory', windDir: 'NW', windMph: 14, gustMph: 21,
        pressureHpa: 1018, pressureTrend: 'Rising steadily', humidity: 68, dewF: 50,
        visibilityMi: 10.0, ceiling: '2,800 ft', aqi: 28, pm25: 6.4, uv: 3,
        sunrise: '07:22', sunset: '17:01', packing: 'Light windbreaker',
        hourlySlots: [
          { time: '09:00', tempF: 55, precip: 15, windMph: 9 },
          { time: '12:00', tempF: 58, precip: 10, windMph: 12 },
          { time: '15:00', tempF: 61, precip: 10, windMph: 14 },
          { time: '18:00', tempF: 64, precip: 5, windMph: 15 },
          { time: '21:00', tempF: 60, precip: 10, windMph: 11 },
          { time: '00:00', tempF: 54, precip: 20, windMph: 8 },
        ],
        daily: [
          { day: 'Today', date: 'Today', wmo: 2, precip: 10, lowF: 51, highF: 64 },
          { day: 'Tue', date: 'Day 2', wmo: 0, precip: 5, lowF: 50, highF: 66 },
          { day: 'Wed', date: 'Day 3', wmo: 61, precip: 70, lowF: 49, highF: 58 },
          { day: 'Thu', date: 'Day 4', wmo: 3, precip: 25, lowF: 48, highF: 59 },
          { day: 'Fri', date: 'Day 5', wmo: 0, precip: 5, lowF: 49, highF: 63 },
          { day: 'Sat', date: 'Day 6', wmo: 2, precip: 15, lowF: 50, highF: 62 },
          { day: 'Sun', date: 'Day 7', wmo: 61, precip: 60, lowF: 48, highF: 57 },
          { day: 'Mon', date: 'Day 8', wmo: 2, precip: 15, lowF: 49, highF: 61 },
          { day: 'Tue', date: 'Day 9', wmo: 1, precip: 10, lowF: 50, highF: 63 },
          { day: 'Wed', date: 'Day 10', wmo: 0, precip: 5, lowF: 51, highF: 65 },
        ],
      },
      {
        id: 'tyo', name: 'Tokyo, JP', shortName: 'Tokyo', icao: 'RJTT',
        timezone: 'Asia/Tokyo', tzLabel: 'JST', lat: 35.6762, lon: 139.6503,
        tempF: 48, feelsF: 45, highF: 54, lowF: 39, condition: 'Clear & Crisp', wmo: 0,
        briefing: 'Dry winter high pressure brings clear Kanto skies and calm evening winds.',
        advisory: 'Dry Air Notice', windDir: 'N', windMph: 9, gustMph: 14,
        pressureHpa: 1024, pressureTrend: 'Steady high', humidity: 42, dewF: 26,
        visibilityMi: 10.0, ceiling: 'Unlimited', aqi: 22, pm25: 5.1, uv: 3,
        sunrise: '06:50', sunset: '16:36', packing: 'Wool coat & scarf',
        hourlySlots: [
          { time: '09:00', tempF: 44, precip: 0, windMph: 7 },
          { time: '12:00', tempF: 51, precip: 0, windMph: 9 },
          { time: '15:00', tempF: 54, precip: 5, windMph: 10 },
          { time: '18:00', tempF: 49, precip: 5, windMph: 8 },
          { time: '21:00', tempF: 45, precip: 0, windMph: 6 },
          { time: '00:00', tempF: 41, precip: 0, windMph: 5 },
        ],
        daily: Array.from({ length: 10 }, (_, i) => ({
          day: i === 0 ? 'Today' : ['Tue','Wed','Thu','Fri','Sat','Sun','Mon','Tue','Wed'][i - 1],
          date: i === 0 ? 'Today' : `Day ${i + 1}`,
          wmo: [0,0,2,1,0,0,2,3,1,0][i], precip: [5,5,15,10,0,0,20,30,10,5][i],
          lowF: 38 + (i % 3), highF: 51 + (i % 4),
        })),
      },
      {
        id: 'zrh', name: 'Zurich, CH', shortName: 'Zurich', icao: 'LSZH',
        timezone: 'Europe/Zurich', tzLabel: 'CET', lat: 47.3769, lon: 8.5417,
        tempF: 39, feelsF: 33, highF: 42, lowF: 31, condition: 'Overcast & Brisk', wmo: 3,
        briefing: 'Low alpine stratus deck persists with light snow showers arriving overnight.',
        advisory: 'Frost Risk Overnight', windDir: 'NE', windMph: 11, gustMph: 18,
        pressureHpa: 1012, pressureTrend: 'Falling slowly', humidity: 79, dewF: 33,
        visibilityMi: 6.2, ceiling: '1,400 ft', aqi: 19, pm25: 4.3, uv: 1,
        sunrise: '08:13', sunset: '16:40', packing: 'Insulated jacket',
        hourlySlots: [
          { time: '09:00', tempF: 34, precip: 20, windMph: 9 },
          { time: '12:00', tempF: 38, precip: 25, windMph: 11 },
          { time: '15:00', tempF: 41, precip: 35, windMph: 12 },
          { time: '18:00', tempF: 39, precip: 45, windMph: 11 },
          { time: '21:00', tempF: 35, precip: 60, windMph: 10 },
          { time: '00:00', tempF: 32, precip: 65, windMph: 8 },
        ],
        daily: Array.from({ length: 10 }, (_, i) => ({
          day: i === 0 ? 'Today' : ['Tue','Wed','Thu','Fri','Sat','Sun','Mon','Tue','Wed'][i - 1],
          date: i === 0 ? 'Today' : `Day ${i + 1}`,
          wmo: [3,71,2,3,71,3,2,1,3,61][i], precip: [35,65,20,25,55,20,15,10,30,45][i],
          lowF: 27 + (i % 4), highF: 36 + (i % 6),
        })),
      },
      {
        id: 'rek', name: 'Reykjavik, IS', shortName: 'Reykjavik', icao: 'BIKF',
        timezone: 'Atlantic/Reykjavik', tzLabel: 'GMT', lat: 64.1466, lon: -21.9426,
        tempF: 34, feelsF: 24, highF: 37, lowF: 28, condition: 'Passing Squalls', wmo: 61,
        briefing: 'North Atlantic bands bring brisk easterly gusts and intermittent rain-snow mix.',
        advisory: 'Gale Watch Offshore', windDir: 'E', windMph: 21, gustMph: 32,
        pressureHpa: 994, pressureTrend: 'Falling rapidly', humidity: 86, dewF: 30,
        visibilityMi: 4.5, ceiling: '900 ft', aqi: 12, pm25: 2.8, uv: 0,
        sunrise: '11:20', sunset: '15:36', packing: 'Waterproof shell',
        hourlySlots: [
          { time: '09:00', tempF: 32, precip: 55, windMph: 19 },
          { time: '12:00', tempF: 34, precip: 65, windMph: 21 },
          { time: '15:00', tempF: 36, precip: 45, windMph: 24 },
          { time: '18:00', tempF: 35, precip: 50, windMph: 20 },
          { time: '21:00', tempF: 31, precip: 70, windMph: 18 },
          { time: '00:00', tempF: 29, precip: 75, windMph: 17 },
        ],
        daily: Array.from({ length: 10 }, (_, i) => ({
          day: i === 0 ? 'Today' : ['Tue','Wed','Thu','Fri','Sat','Sun','Mon','Tue','Wed'][i - 1],
          date: i === 0 ? 'Today' : `Day ${i + 1}`,
          wmo: [61,2,71,3,71,3,61,2,3,71][i], precip: [65,30,75,35,60,40,55,25,30,65][i],
          lowF: 24 + (i % 5), highF: 32 + (i % 6),
        })),
      },
      {
        id: 'nyc', name: 'New York, NY', shortName: 'New York', icao: 'KJFK',
        timezone: 'America/New_York', tzLabel: 'EST', lat: 40.7128, lon: -74.006,
        tempF: 44, feelsF: 39, highF: 47, lowF: 35, condition: 'Mostly Sunny', wmo: 1,
        briefing: 'Bright winter sunshine with a light northwest breeze across Hudson corridors.',
        advisory: 'Good Flight Ops', windDir: 'NW', windMph: 12, gustMph: 18,
        pressureHpa: 1022, pressureTrend: 'Rising', humidity: 52, dewF: 28,
        visibilityMi: 10.0, ceiling: 'Unlimited', aqi: 34, pm25: 8.1, uv: 2,
        sunrise: '07:20', sunset: '16:36', packing: 'Midweight overcoat',
        hourlySlots: [
          { time: '09:00', tempF: 38, precip: 5, windMph: 10 },
          { time: '12:00', tempF: 44, precip: 5, windMph: 12 },
          { time: '15:00', tempF: 47, precip: 10, windMph: 13 },
          { time: '18:00', tempF: 42, precip: 5, windMph: 10 },
          { time: '21:00', tempF: 38, precip: 0, windMph: 8 },
          { time: '00:00', tempF: 36, precip: 0, windMph: 7 },
        ],
        daily: Array.from({ length: 10 }, (_, i) => ({
          day: i === 0 ? 'Today' : ['Tue','Wed','Thu','Fri','Sat','Sun','Mon','Tue','Wed'][i - 1],
          date: i === 0 ? 'Today' : `Day ${i + 1}`,
          wmo: [1,2,3,0,1,61,2,0,1,2][i], precip: [5,15,25,5,10,55,15,5,10,15][i],
          lowF: 31 + (i % 5), highF: 41 + (i % 8),
        })),
      },
      {
        id: 'lon', name: 'London, UK', shortName: 'London', icao: 'EGLL',
        timezone: 'Europe/London', tzLabel: 'GMT', lat: 51.5074, lon: -0.1278,
        tempF: 46, feelsF: 41, highF: 49, lowF: 41, condition: 'Light Drizzle', wmo: 51,
        briefing: 'Patchy Thames valley drizzle tapering by evening; damp commuter roads.',
        advisory: 'Wet Pavement Notice', windDir: 'SW', windMph: 13, gustMph: 20,
        pressureHpa: 1009, pressureTrend: 'Steady', humidity: 84, dewF: 42,
        visibilityMi: 5.5, ceiling: '1,100 ft', aqi: 31, pm25: 7.4, uv: 1,
        sunrise: '08:06', sunset: '15:58', packing: 'Compact umbrella',
        hourlySlots: [
          { time: '09:00', tempF: 43, precip: 45, windMph: 11 },
          { time: '12:00', tempF: 46, precip: 50, windMph: 13 },
          { time: '15:00', tempF: 49, precip: 40, windMph: 14 },
          { time: '18:00', tempF: 47, precip: 30, windMph: 12 },
          { time: '21:00', tempF: 44, precip: 25, windMph: 10 },
          { time: '00:00', tempF: 42, precip: 20, windMph: 9 },
        ],
        daily: Array.from({ length: 10 }, (_, i) => ({
          day: i === 0 ? 'Today' : ['Tue','Wed','Thu','Fri','Sat','Sun','Mon','Tue','Wed'][i - 1],
          date: i === 0 ? 'Today' : `Day ${i + 1}`,
          wmo: [51,3,2,61,3,2,1,3,51,2][i], precip: [45,25,15,60,30,20,10,25,40,15][i],
          lowF: 38 + (i % 4), highF: 47 + (i % 4),
        })),
      },
    ];

    const RADAR_STATIONS = {
      kmux: {
        id: 'kmux', pill: 'Bay Area · KMUX', title: 'Northern California · KMUX Doppler',
        coords: '37°46′N 122°25′W | 0 – 25 km', centerLabel: 'KMUX',
        cells: [
          { id: 'C-41', name: 'C-41 · Offshore Rain Band', dbz: 38, label: 'Moderate', move: 'Moving NE 14 kt', x: 0.34, y: 0.56 },
          { id: 'C-44', name: 'C-44 · North Bay Showers', dbz: 29, label: 'Light', move: 'Moving NE 11 kt', x: 0.61, y: 0.33 },
        ],
        metar: [
          { icao: 'KSFO', name: 'San Francisco Intl', wind: 'NW 14 kt', pressure: '1018 hPa · 10 mi' },
          { icao: 'KOAK', name: 'Oakland Metro', wind: 'WNW 11 kt', pressure: '1018 hPa · 10 mi' },
          { icao: 'KSJC', name: 'San Jose Mineta', wind: 'NW 9 kt', pressure: '1019 hPa · 10 mi' },
        ],
      },
      bikf: {
        id: 'bikf', pill: 'Reykjavik · BIKF', title: 'Southwest Iceland · BIKF Doppler',
        coords: '64°08′N 21°56′W | 0 – 40 km', centerLabel: 'BIKF',
        cells: [
          { id: 'N-12', name: 'N-12 · Faxaflói Squall Line', dbz: 42, label: 'Moderate', move: 'Moving E 22 kt', x: 0.42, y: 0.44 },
          { id: 'N-18', name: 'N-18 · Reykjanes Snow Band', dbz: 31, label: 'Light', move: 'Moving ENE 18 kt', x: 0.66, y: 0.62 },
        ],
        metar: [
          { icao: 'BIKF', name: 'Keflavik Intl', wind: 'E 21 kt', pressure: '994 hPa · 4.5 mi' },
          { icao: 'BIRK', name: 'Reykjavik City', wind: 'ENE 18 kt', pressure: '995 hPa · 5.0 mi' },
        ],
      },
      lszh: {
        id: 'lszh', pill: 'Zurich · LSZH', title: 'Swiss Plateau · LSZH Doppler',
        coords: '47°27′N 08°32′E | 0 – 30 km', centerLabel: 'LSZH',
        cells: [
          { id: 'A-07', name: 'A-07 · Alpine Upslope Band', dbz: 34, label: 'Light', move: 'Moving SE 12 kt', x: 0.56, y: 0.48 },
        ],
        metar: [
          { icao: 'LSZH', name: 'Zurich Airport', wind: 'NE 11 kt', pressure: '1012 hPa · 6.2 mi' },
          { icao: 'LSZB', name: 'Bern-Belp', wind: 'NE 8 kt', pressure: '1013 hPa · 7.0 mi' },
        ],
      },
    };

    /*************************************************************************
     * 2. APPLICATION STATE & STORAGE
     *************************************************************************/
    const STORAGE_KEY = 'isobar_v2_state';
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch (_) {}

    const rawJsonCache = {}; // { cityId: { forecast, aqi, endpoints } }

    const state = {
      view: 'forecast',
      unit: saved.unit || 'F',
      dark: Boolean(saved.dark),
      autoLocate: Boolean(saved.autoLocate),
      cities: Array.isArray(saved.cities) && saved.cities.length ? saved.cities : JSON.parse(JSON.stringify(BASELINE_CITIES)),
      activeCityId: saved.activeCityId || 'sfo',
      liveLocation: saved.liveLocation || null, // { id:'live', source:'LIVE GPS'|'IP ESTIMATE', lat, lon, name, shortName }
      locating: false,
      selectedDayIndex: 0,
      hourlyMetric: 'temp',
      selectedSlotIndex: 1,
      showAllMobileDays: false,
      miniLayer: 'precip',
      miniPlaying: false,
      miniFrame: 0,
      radarStation: 'kmux',
      radarLayer: 'precip',
      radarPlaying: true,
      radarOffset: 0,
      radarZoom: 1.0,
      radarFocusCell: null,
      citySort: 'default',
      cityFilter: '',
      jsonTab: 'forecast',
    };

    function persistState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          unit: state.unit,
          dark: state.dark,
          autoLocate: state.autoLocate,
          activeCityId: state.activeCityId,
          liveLocation: state.liveLocation,
          cities: state.cities,
        }));
      } catch (_) {}
    }

    function getActiveCity() {
      return state.cities.find((c) => c.id === state.activeCityId) || state.cities[0];
    }

    /*************************************************************************
     * 3. FORMATTING, WMO LABELS, DYNAMIC BRIEFINGS & ICONS
     *************************************************************************/
    const fmtTemp = (f) => `${state.unit === 'C' ? Math.round(((f - 32) * 5) / 9) : Math.round(f)}°`;
    const fmtWind = (mph) => state.unit === 'C' ? `${Math.round(mph * 1.60934)} km/h` : `${Math.round(mph)} mph`;
    const fmtVis = (mi) => state.unit === 'C' ? `${(mi * 1.60934).toFixed(1)} km` : `${Number(mi).toFixed(1)} mi`;

    function formatCoord(lat, lon) {
      const latD = `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'}`;
      const lonD = `${Math.abs(lon).toFixed(2)}°${lon >= 0 ? 'E' : 'W'}`;
      return `${latD} ${lonD}`;
    }

    function degToCardinal(deg = 0) {
      const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
      return dirs[Math.round(deg / 45) % 8];
    }

    function wmoToLabel(code) {
      const map = {
        0: 'Clear Sky', 1: 'Mostly Sunny', 2: 'Partly Cloudy', 3: 'Overcast',
        45: 'Fog', 48: 'Rime Fog', 51: 'Light Drizzle', 53: 'Moderate Drizzle',
        55: 'Dense Drizzle', 61: 'Light Rain', 63: 'Moderate Rain', 65: 'Heavy Rain',
        71: 'Light Snow', 73: 'Snow', 75: 'Heavy Snow', 80: 'Rain Showers',
        81: 'Moderate Showers', 82: 'Heavy Showers', 95: 'Thunderstorm',
      };
      return map[code] || 'Partly Cloudy';
    }

    function deriveAdvisory(city) {
      if (city.wmo >= 95) return 'Thunderstorm Watch';
      if (city.windMph >= 20) return 'Strong Wind Advisory';
      if (city.aqi >= 151) return 'Poor Air Quality Alert';
      if (city.daily && city.daily[0] && city.daily[0].precip >= 65) return 'Wet Conditions Advisory';
      if (city.tempF <= 34) return 'Frost Risk Overnight';
      if (city.windMph >= 12) return 'Breeze Advisory';
      return 'Calm Conditions';
    }

    function derivePacking(tempF, precip) {
      if (precip >= 50) return 'Compact umbrella';
      if (tempF <= 36) return 'Insulated jacket';
      if (tempF <= 52) return 'Wool coat & scarf';
      if (tempF <= 68) return 'Light windbreaker';
      return 'Breathable layers';
    }

    function aqiTier(aqi) {
      if (aqi <= 50) return { label: 'Good', color: '#1E6B45', desc: 'Clean air; ideal for prolonged outdoor exertion.' };
      if (aqi <= 100) return { label: 'Moderate', color: '#A85506', desc: 'Acceptable air quality; unusually sensitive individuals should pace intense effort.' };
      if (aqi <= 150) return { label: 'Sensitive', color: '#B45309', desc: 'Unhealthy for sensitive groups; shorten prolonged outdoor exertion.' };
      if (aqi <= 200) return { label: 'Unhealthy', color: '#BA1A1A', desc: 'Everyone may begin to experience effects; favor indoor training.' };
      if (aqi <= 300) return { label: 'Very Unhealthy', color: '#7B1318', desc: 'Health alert; avoid strenuous outdoor activity.' };
      return { label: 'Hazardous', color: '#4B0B0E', desc: 'Emergency conditions; remain indoors with filtered air.' };
    }

    function getWeatherSVG(wmo = 2, className = 'w-6 h-6') {
      if (wmo === 0 || wmo === 1) {
        return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`;
      }
      if (wmo === 2) {
        return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v2M4.93 4.93l1.41 1.41M20 12h2M19.07 4.93l1.41 1.41"/><path d="M15.947 12.65a4 4 0 0 0-5.925-4.128"/><path d="M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6z"/></svg>`;
      }
      if (wmo >= 71 && wmo <= 77) {
        return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"/></svg>`;
      }
      if ((wmo >= 51 && wmo <= 67) || wmo >= 80) {
        return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 16.2A4.5 4.5 0 0 0 17.5 8h-1.8A7 7 0 1 0 4 14.9"/><path d="M16 14v6M8 14v6M12 16v6"/></svg>`;
      }
      return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>`;
    }

    function getLocalTime(tz) {
      try {
        return new Intl.DateTimeFormat('en-GB', {
          timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false,
        }).format(new Date());
      } catch (_) {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
      }
    }

    /*************************************************************************
     * 4. LIVE LOCATION (GPS + BIGDATACLOUD REVERSE GEOCODE / IP FALLBACK)
     *************************************************************************/
    function showLocationBanner(msg) {
      document.getElementById('location-banner-text').textContent = msg;
      document.getElementById('location-banner').classList.remove('hidden');
    }

    function setLocatingUI(busy) {
      state.locating = busy;
      const label = document.getElementById('locate-label');
      const icon = document.getElementById('locate-icon');
      if (busy) {
        label.textContent = 'Locating...';
        icon.classList.add('hidden');
        if (!document.getElementById('locate-spin')) {
          const sp = document.createElement('span');
          sp.id = 'locate-spin';
          sp.className = 'spinner';
          document.getElementById('locate-btn').prepend(sp);
        }
      } else {
        const sp = document.getElementById('locate-spin');
        if (sp) sp.remove();
        icon.classList.remove('hidden');
        renderLocateUI();
      }
    }

    function renderLocateUI() {
      const dot = document.getElementById('locate-dot');
      const label = document.getElementById('locate-label');
      const badge = document.getElementById('loc-source-badge');
      const coordsEl = document.getElementById('loc-coords-readout');
      const statusEl = document.getElementById('loc-popover-status');
      const autoBox = document.getElementById('toggle-auto-locate');
      autoBox.checked = state.autoLocate;

      if (state.liveLocation) {
        dot.classList.remove('hidden');
        label.textContent = `Live · ${state.liveLocation.shortName}`;
        badge.textContent = state.liveLocation.source;
        badge.style.background = '#1E6B45';
        badge.style.color = '#FFFFFF';
        coordsEl.textContent = formatCoord(state.liveLocation.lat, state.liveLocation.lon);
        statusEl.textContent = `Locked on ${state.liveLocation.name}`;
      } else {
        dot.classList.add('hidden');
        label.textContent = 'Locate Me';
        badge.textContent = 'NOT SET';
        badge.style.background = 'var(--tile)';
        badge.style.color = 'var(--muted)';
        coordsEl.textContent = '—';
        statusEl.textContent = 'Detect local weather telemetry';
      }
    }

    async function applyLiveCoordinates(lat, lon, sourceLabel) {
      let placeName = 'Live Location';
      let shortName = 'Live';
      let countryCode = '';
      try {
        const revUrl = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`;
        const revRes = await fetch(revUrl);
        if (revRes.ok) {
          const rev = await revRes.json();
          const cityPart = rev.city || rev.locality || rev.principalSubdivision || 'Current Area';
          countryCode = rev.countryCode || '';
          shortName = cityPart;
          placeName = countryCode ? `${cityPart}, ${countryCode}` : cityPart;
        }
      } catch (_) {}

      state.liveLocation = { id: 'live', source: sourceLabel, lat, lon, name: placeName, shortName };

      // Pin/update live city in state.cities
      let liveCity = state.cities.find((c) => c.id === 'live');
      if (!liveCity) {
        liveCity = JSON.parse(JSON.stringify(BASELINE_CITIES[0]));
        liveCity.id = 'live';
        liveCity.isLive = true;
        state.cities.unshift(liveCity);
      }
      liveCity.name = placeName;
      liveCity.shortName = shortName;
      liveCity.icao = sourceLabel;
      liveCity.lat = lat;
      liveCity.lon = lon;
      liveCity.advisory = 'Live Station';

      state.activeCityId = 'live';
      state.radarStation = 'live';
      document.getElementById('location-banner').classList.add('hidden');
      document.getElementById('locate-popover').classList.add('hidden');
      persistState();
      renderAll();
      await refreshCityFromAPI(liveCity);
    }

    async function requestIPLocation() {
      setLocatingUI(true);
      try {
        const res = await fetch('https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=en');
        if (!res.ok) throw new Error('IP lookup failed');
        const data = await res.json();
        const lat = Number(data.latitude);
        const lon = Number(data.longitude);
        if (Number.isFinite(lat) && Number.isFinite(lon)) {
          await applyLiveCoordinates(lat, lon, 'IP ESTIMATE');
        } else {
          showLocationBanner('Could not determine approximate IP location.');
        }
      } catch (_) {
        showLocationBanner('Unable to reach IP geolocation service.');
      } finally {
        setLocatingUI(false);
      }
    }

    function requestGPSLocation() {
      if (!navigator.geolocation) {
        showLocationBanner('Geolocation is not supported in this browser.');
        return;
      }
      setLocatingUI(true);
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          await applyLiveCoordinates(pos.coords.latitude, pos.coords.longitude, 'LIVE GPS');
          setLocatingUI(false);
        },
        () => {
          setLocatingUI(false);
          showLocationBanner('Browser location was denied or blocked in this preview.');
        },
        { enableHighAccuracy: true, timeout: 8000, maximumAge: 0 }
      );
    }

    /*************************************************************************
     * 5. LIVE OPEN-METEO API (Forecast + Air Quality)
     *************************************************************************/
    async function refreshCityFromAPI(city) {
      if (!city) return;
      const wxUrl =
        `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}` +
        `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m` +
        `&hourly=temperature_2m,relative_humidity_2m,dew_point_2m,precipitation_probability,weather_code,visibility,wind_speed_10m,wind_direction_10m,uv_index` +
        `&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max` +
        `&temperature_unit=fahrenheit&wind_speed_unit=mph&forecast_days=10&timezone=auto`;

      const aqiUrl =
        `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${city.lat}&longitude=${city.lon}` +
        `&current=us_aqi,pm2_5,pm10,uv_index,ozone&timezone=auto`;

      try {
        const [wxRes, aqiRes] = await Promise.all([fetch(wxUrl), fetch(aqiUrl)]);
        if (!wxRes.ok) return;
        const wx = await wxRes.json();
        const aqiData = aqiRes.ok ? await aqiRes.json() : null;

        rawJsonCache[city.id] = {
          forecast: wx,
          aqi: aqiData,
          endpoints: { forecast: wxUrl, airQuality: aqiUrl },
        };

        const cur = wx.current;
        city.timezone = wx.timezone || city.timezone;
        city.tzLabel = wx.timezone_abbreviation || city.tzLabel || '';
        city.tempF = Math.round(cur.temperature_2m);
        city.feelsF = Math.round(cur.apparent_temperature);
        city.humidity = Math.round(cur.relative_humidity_2m);
        city.wmo = cur.weather_code;
        city.condition = wmoToLabel(cur.weather_code);
        city.windMph = Math.round(cur.wind_speed_10m);
        city.gustMph = Math.round(cur.wind_gusts_10m || cur.wind_speed_10m * 1.3);
        city.windDir = degToCardinal(cur.wind_direction_10m || 0);
        city.windDeg = Math.round(cur.wind_direction_10m || 0);
        city.pressureHpa = Math.round(cur.pressure_msl || city.pressureHpa);
        city.ceiling = cur.cloud_cover != null ? `Cloud cover ${cur.cloud_cover}%` : city.ceiling;

        if (wx.hourly && wx.hourly.dew_point_2m && wx.hourly.dew_point_2m[0] != null) {
          city.dewF = Math.round(wx.hourly.dew_point_2m[0]);
        }
        if (wx.hourly && wx.hourly.visibility && wx.hourly.visibility[0] != null) {
          city.visibilityMi = Math.min(10, Math.max(0.2, wx.hourly.visibility[0] / 1609.34));
        }

        if (wx.daily && wx.daily.time) {
          city.highF = Math.round(wx.daily.temperature_2m_max[0]);
          city.lowF = Math.round(wx.daily.temperature_2m_min[0]);
          city.uv = Math.round(wx.daily.uv_index_max[0] || city.uv);
          if (wx.daily.sunrise[0]) city.sunrise = wx.daily.sunrise[0].slice(11, 16);
          if (wx.daily.sunset[0]) city.sunset = wx.daily.sunset[0].slice(11, 16);

          city.daily = wx.daily.time.slice(0, 10).map((iso, i) => {
            const d = new Date(iso + 'T12:00:00');
            return {
              day: i === 0 ? 'Today' : d.toLocaleDateString('en-US', { weekday: 'short' }),
              date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
              wmo: wx.daily.weather_code[i],
              precip: wx.daily.precipitation_probability_max[i] ?? 0,
              lowF: Math.round(wx.daily.temperature_2m_min[i]),
              highF: Math.round(wx.daily.temperature_2m_max[i]),
            };
          });
        }

        if (wx.hourly && wx.hourly.temperature_2m) {
          const slots = [9, 12, 15, 18, 21, 0];
          city.hourlySlots = slots.map((h) => {
            const idx = h === 0 ? 23 : h;
            return {
              time: `${String(h).padStart(2, '0')}:00`,
              tempF: Math.round(wx.hourly.temperature_2m[idx] ?? city.tempF),
              precip: Math.round(wx.hourly.precipitation_probability[idx] ?? 0),
              windMph: Math.round(wx.hourly.wind_speed_10m[idx] ?? city.windMph),
            };
          });
        }

        if (aqiData && aqiData.current) {
          city.aqi = Math.round(aqiData.current.us_aqi ?? city.aqi);
          city.pm25 = Number((aqiData.current.pm2_5 ?? city.pm25).toFixed(1));
        }

        city.advisory = deriveAdvisory(city);
        city.packing = derivePacking(city.tempF, city.daily[0]?.precip ?? 0);
        city.briefing = `${city.condition} with ${city.windDir} ${fmtWind(city.windMph)} winds; ${city.daily[0]?.precip ?? 0}% chance of precipitation today.`;

        const banner = document.getElementById('sync-banner');
        document.getElementById('sync-text').textContent = `Live Open-Meteo telemetry synced · ${city.icao} · ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        banner.classList.remove('hidden');

        persistState();
        renderAll();
      } catch (_) {
        // Keep baseline gracefully
      }
    }

    /*************************************************************************
     * 6. RENDERING
     *************************************************************************/
    function applyTheme() {
      document.documentElement.classList.toggle('dark', state.dark);
      document.getElementById('theme-icon-sun').classList.toggle('hidden', !state.dark);
      document.getElementById('theme-icon-moon').classList.toggle('hidden', state.dark);
    }

    function getActiveRadarStation() {
      if (state.radarStation === 'live' && state.liveLocation) {
        const liveCity = state.cities.find((c) => c.id === 'live') || getActiveCity();
        return {
          id: 'live',
          pill: `Live · ${state.liveLocation.shortName}`,
          title: `${state.liveLocation.name} · Regional Radar`,
          coords: `${formatCoord(state.liveLocation.lat, state.liveLocation.lon)} | 0 – 30 km`,
          centerLabel: state.liveLocation.shortName.slice(0, 4).toUpperCase(),
          windDeg: liveCity.windDeg || 315,
          pressureHpa: liveCity.pressureHpa || 1013,
          cells: [
            { id: 'L-01', name: 'L-01 · Regional Echo Band', dbz: liveCity.daily[0]?.precip > 30 ? 36 : 22, label: liveCity.daily[0]?.precip > 30 ? 'Moderate' : 'Light', move: `Moving ${liveCity.windDir} ${Math.max(8, liveCity.windMph)} kt`, x: 0.36, y: 0.54 },
            { id: 'L-02', name: 'L-02 · High Cloud Deck', dbz: 18, label: 'Trace', move: `Drifting ${liveCity.windDir} 10 kt`, x: 0.64, y: 0.35 },
          ],
          metar: [
            { icao: state.liveLocation.source, name: state.liveLocation.shortName, wind: `${liveCity.windDir} ${liveCity.windMph} mph`, pressure: `${liveCity.pressureHpa} hPa · ${fmtVis(liveCity.visibilityMi)}` },
            { icao: 'REG-N', name: 'North Sector +15 km', wind: `${liveCity.windDir} ${Math.max(2, liveCity.windMph - 2)} mph`, pressure: `${liveCity.pressureHpa + 1} hPa · 10 mi` },
            { icao: 'REG-S', name: 'South Sector +15 km', wind: `${liveCity.windDir} ${liveCity.windMph + 2} mph`, pressure: `${liveCity.pressureHpa - 1} hPa · 10 mi` },
          ],
        };
      }
      return RADAR_STATIONS[state.radarStation] || RADAR_STATIONS.kmux;
    }

    function renderHeader() {
      const city = getActiveCity();
      const isMobile = window.innerWidth < 768;
      const subtitleMap = {
        forecast: 'Meteorological Desk',
        radar: 'Radar & Storm Desk',
        cities: 'Multi-City Travel Desk',
      };
      document.getElementById('header-title').textContent = isMobile ? city.shortName : 'Isobar';
      document.getElementById('header-subtitle').textContent = isMobile
        ? `${city.icao} · ${getLocalTime(city.timezone)}`
        : subtitleMap[state.view];

      // Unit pill
      const uF = document.getElementById('unit-f');
      const uC = document.getElementById('unit-c');
      uF.style.background = state.unit === 'F' ? '#7B1318' : 'transparent';
      uF.style.color = state.unit === 'F' ? '#FFFFFF' : 'var(--muted)';
      uC.style.background = state.unit === 'C' ? '#7B1318' : 'transparent';
      uC.style.color = state.unit === 'C' ? '#FFFFFF' : 'var(--muted)';

      // Nav tabs
      document.querySelectorAll('.nav-tab, .mobile-nav-tab').forEach((btn) => {
        const active = btn.dataset.view === state.view;
        btn.style.background = active ? '#7B1318' : 'transparent';
        btn.style.color = active ? '#FFFFFF' : 'var(--muted)';
      });

      // Context pills
      const ctx = document.getElementById('header-context-pills');
      if (state.view === 'forecast') {
        ctx.innerHTML = state.cities
          .slice(0, 5)
          .map((c) => {
            const active = c.id === state.activeCityId;
            const bg = active ? (c.isLive ? '#7B1318' : '#3B6090') : 'var(--card)';
            return `<button data-city-pill="${c.id}" class="pill-btn px-2.5 py-1 text-xs font-semibold border cursor-pointer tabular whitespace-nowrap"
              style="background:${bg}; color:${active ? '#FFFFFF' : 'var(--ink)'}; border-color:${active ? bg : 'var(--border)'};">
              ${c.isLive ? '● ' : ''}${c.shortName} <span class="font-mono font-normal opacity-90 ml-0.5">${fmtTemp(c.tempF)}</span>
            </button>`;
          })
          .join('');
        ctx.querySelectorAll('[data-city-pill]').forEach((b) =>
          b.addEventListener('click', () => selectCity(b.dataset.cityPill))
        );
      } else if (state.view === 'cities') {
        const sorts = [
          { id: 'default', label: 'Default Order' },
          { id: 'warmest', label: 'Warmest First' },
          { id: 'cleanest', label: 'Cleanest Air' },
        ];
        ctx.innerHTML = sorts
          .map((s) => {
            const active = state.citySort === s.id;
            return `<button data-sort="${s.id}" class="pill-btn px-3 py-1 text-xs font-semibold border cursor-pointer whitespace-nowrap"
              style="background:${active ? '#3B6090' : 'var(--card)'}; color:${active ? '#FFFFFF' : 'var(--ink)'}; border-color:${active ? '#3B6090' : 'var(--border)'};">
              ${s.label}
            </button>`;
          })
          .join('');
        ctx.querySelectorAll('[data-sort]').forEach((b) =>
          b.addEventListener('click', () => {
            state.citySort = b.dataset.sort;
            renderHeader();
            renderCitiesView();
          })
        );
      } else {
        const stationList = [...Object.values(RADAR_STATIONS)];
        if (state.liveLocation) {
          stationList.unshift({ id: 'live', pill: `Live · ${state.liveLocation.shortName}` });
        }
        const stHtml = stationList
          .map((st) => {
            const active = state.radarStation === st.id;
            return `<button data-rstation="${st.id}" class="pill-btn px-2.5 py-1 text-xs font-semibold border cursor-pointer whitespace-nowrap"
              style="background:${active ? '#7B1318' : 'var(--card)'}; color:${active ? '#FFFFFF' : 'var(--ink)'}; border-color:${active ? '#7B1318' : 'var(--border)'};">
              ${st.pill}
            </button>`;
          })
          .join('');
        const lHtml = [
          { id: 'precip', label: 'Precipitation' },
          { id: 'wind', label: 'Wind Vectors' },
          { id: 'pressure', label: 'Pressure Isobars' },
        ]
          .map((l) => {
            const active = state.radarLayer === l.id;
            return `<button data-rlayer="${l.id}" class="pill-btn px-2.5 py-1 text-xs font-semibold border cursor-pointer whitespace-nowrap"
              style="background:${active ? '#3B6090' : 'var(--card)'}; color:${active ? '#FFFFFF' : 'var(--ink)'}; border-color:${active ? '#3B6090' : 'var(--border)'};">
              ${l.label}
            </button>`;
          })
          .join('');
        ctx.innerHTML = stHtml + '<span class="w-px h-4 mx-0.5" style="background:var(--border)"></span>' + lHtml;
        ctx.querySelectorAll('[data-rstation]').forEach((b) =>
          b.addEventListener('click', () => {
            state.radarStation = b.dataset.rstation;
            state.radarFocusCell = null;
            renderHeader();
            renderRadarDesk();
          })
        );
        ctx.querySelectorAll('[data-rlayer]').forEach((b) =>
          b.addEventListener('click', () => {
            state.radarLayer = b.dataset.rlayer;
            renderHeader();
            drawFullRadar();
          })
        );
      }

      renderLocateUI();
    }

    function renderForecastView() {
      const c = getActiveCity();
      const aqi = aqiTier(c.aqi);

      document.getElementById('hero-city').textContent = c.name;
      document.getElementById('hero-icao').textContent = `${c.icao} · ${getLocalTime(c.timezone)} ${c.tzLabel || ''}`;
      document.getElementById('hero-advisory-text').textContent = c.advisory || deriveAdvisory(c);
      document.getElementById('hero-icon').innerHTML = getWeatherSVG(c.wmo, 'w-full h-full');
      document.getElementById('hero-temp').textContent = fmtTemp(c.tempF);
      document.getElementById('hero-condition').textContent = c.condition;
      document.getElementById('hero-feels-short').textContent = `Feels ${fmtTemp(c.feelsF)}`;
      document.getElementById('hero-briefing').textContent = c.briefing;
      document.getElementById('hero-hl').textContent = `Feels ${fmtTemp(c.feelsF)} · H: ${fmtTemp(c.highF)} · L: ${fmtTemp(c.lowF)}`;

      document.getElementById('metric-wind').textContent = `${c.windDir} ${fmtWind(c.windMph)}`;
      document.getElementById('metric-wind-sub').textContent = `Gusts to ${fmtWind(c.gustMph)}`;
      document.getElementById('mobile-aqi-val').textContent = `${c.aqi} · ${aqi.label}`;
      document.getElementById('mobile-aqi-val').style.color = aqi.color;
      document.getElementById('mobile-aqi-sub').textContent = `PM2.5 ${c.pm25}`;
      document.getElementById('metric-pressure').textContent = `${c.pressureHpa} hPa`;
      document.getElementById('metric-pressure-sub').textContent = c.pressureTrend;
      document.getElementById('metric-humidity').textContent = `${c.humidity}%`;
      document.getElementById('metric-humidity-sub').textContent = `Dew point ${fmtTemp(c.dewF)}`;
      document.getElementById('metric-vis').textContent = fmtVis(c.visibilityMi);
      document.getElementById('metric-vis-sub').textContent = c.ceiling;

      // 10-Day Outlook
      const isMobile = window.innerWidth < 768;
      const visibleDays = isMobile && !state.showAllMobileDays ? c.daily.slice(0, 5) : c.daily;
      document.getElementById('outlook-heading').textContent = isMobile && !state.showAllMobileDays ? '5-Day Outlook' : '10-Day Outlook';
      document.getElementById('toggle-mobile-days').textContent = state.showAllMobileDays ? 'Show 5 days' : 'Show all 10 days';
      const allLows = Math.min(...c.daily.map((d) => d.lowF));
      const allHighs = Math.max(...c.daily.map((d) => d.highF));
      const span = Math.max(1, allHighs - allLows);
      document.getElementById('outlook-range').textContent = `${c.daily[0].date}–${c.daily[c.daily.length - 1].date}`;

      const dailyList = document.getElementById('daily-list');
      dailyList.innerHTML = visibleDays
        .map((d, idx) => {
          const active = idx === state.selectedDayIndex;
          const leftPct = ((d.lowF - allLows) / span) * 100;
          const widthPct = Math.max(12, ((d.highF - d.lowF) / span) * 100);
          return `
            <button data-day-idx="${idx}" class="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-left cursor-pointer transition-colors"
              style="background:${active ? 'var(--tile)' : 'transparent'}; border-color:${active ? '#7B1318' : 'transparent'};">
              <div class="w-16 shrink-0">
                <div class="text-xs font-semibold">${d.day}</div>
                <div class="text-[11px] font-mono tabular" style="color:var(--muted);">${d.date}</div>
              </div>
              <div class="flex items-center gap-1.5 w-14 shrink-0" style="color:#3B6090;">
                ${getWeatherSVG(d.wmo, 'w-4 h-4')}
                <span class="font-mono text-[11px] tabular">${d.precip}%</span>
              </div>
              <span class="font-mono text-xs tabular w-8 text-right" style="color:var(--muted);">${fmtTemp(d.lowF)}</span>
              <div class="flex-1 h-1.5 rounded-full overflow-hidden mx-1" style="background:rgba(139,113,111,0.18);">
                <div class="h-full rounded-full" style="margin-left:${leftPct}%; width:${widthPct}%; background:linear-gradient(90deg, #9B2C2C, #7B1318);"></div>
              </div>
              <span class="font-mono text-xs font-bold tabular w-8">${fmtTemp(d.highF)}</span>
            </button>`;
        })
        .join('');
      dailyList.querySelectorAll('[data-day-idx]').forEach((b) =>
        b.addEventListener('click', () => {
          state.selectedDayIndex = Number(b.dataset.dayIdx);
          renderForecastView();
        })
      );

      renderHourlyCurve(c);

      document.querySelectorAll('.mini-layer-btn').forEach((b) => {
        const active = b.dataset.miniLayer === state.miniLayer;
        b.style.background = active ? '#3B6090' : 'var(--tile)';
        b.style.color = active ? '#FFFFFF' : 'var(--muted)';
      });
      document.getElementById('mini-radar-time').textContent = `Live · ${getLocalTime(c.timezone)}`;
      document.getElementById('mini-radar-sub').textContent = `${c.condition} · ${c.windDir} ${fmtWind(c.windMph)}`;

      // Air Quality
      document.getElementById('aqi-badge').textContent = aqi.label;
      document.getElementById('aqi-badge').style.backgroundColor = aqi.color;
      document.getElementById('aqi-value').textContent = `${c.aqi} AQI`;
      document.getElementById('aqi-pm25').textContent = `PM2.5 ${c.pm25} µg/m³`;
      document.getElementById('aqi-bar').style.width = `${Math.min(100, Math.max(8, (c.aqi / 200) * 100))}%`;
      document.getElementById('aqi-bar').style.backgroundColor = aqi.color;
      document.getElementById('aqi-desc').textContent = aqi.desc;

      // UV & Daylight
      const uvCat = c.uv <= 2 ? 'Low' : c.uv <= 5 ? 'Moderate' : c.uv <= 7 ? 'High' : 'Very High';
      document.getElementById('uv-value').textContent = `${c.uv} ${uvCat}`;
      document.getElementById('uv-bar').style.width = `${Math.min(100, Math.max(8, (c.uv / 10) * 100))}%`;
      document.getElementById('sunrise-time').textContent = c.sunrise;
      document.getElementById('sunset-time').textContent = c.sunset;

      // Outdoor Planning
      const precipToday = c.daily[0]?.precip ?? 0;
      const runSt = c.aqi <= 50 && precipToday < 45 ? { label: 'Ideal', bg: '#A7EFF3', fg: '#004548' } : c.aqi > 100 ? { label: 'Caution', bg: '#FFDAD6', fg: '#93000A' } : { label: 'Fair', bg: '#FFE3C2', fg: '#7A3E00' };
      const bikeSt = c.windMph > 14 ? { label: 'Fair', bg: '#FADBD8', fg: '#7B1318' } : { label: 'Ideal', bg: '#A7EFF3', fg: '#004548' };
      const commSt = precipToday >= 50 ? { label: 'Wet', bg: '#D4E3FF', fg: '#001C3A' } : { label: 'Clear', bg: '#A7EFF3', fg: '#004548' };

      document.getElementById('outdoor-list').innerHTML = [
        { title: 'Running', sub: c.aqi <= 50 ? 'Clean air, light breeze' : `${aqi.label} air quality`, st: runSt, icon: 'M13 4v6l4 2' },
        { title: 'Cycling', sub: `${c.windDir} ${fmtWind(c.windMph)} wind`, st: bikeSt, icon: 'M5 17a3 3 0 1 0 6 0 3 3 0 0 0-6 0zm8 0a3 3 0 1 0 6 0 3 3 0 0 0-6 0z' },
        { title: 'Commute', sub: precipToday >= 50 ? 'Allow extra braking room' : 'Dry roads expected', st: commSt, icon: 'M5 17h14v-5l-2-5H7l-2 5v5z' },
      ]
        .map(
          (item) => `
          <div class="isobar-tile p-3 flex items-center justify-between gap-3">
            <div class="flex items-center gap-2.5 min-w-0">
              <svg class="w-4 h-4 shrink-0" style="color:var(--muted);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="${item.icon}"/></svg>
              <div class="min-w-0">
                <div class="text-xs font-semibold">${item.title}</div>
                <div class="text-[11px] truncate" style="color:var(--muted);">${item.sub}</div>
              </div>
            </div>
            <span class="pill-btn px-2.5 py-0.5 text-[11px] font-semibold shrink-0" style="background:${item.st.bg}; color:${item.st.fg};">${item.st.label}</span>
          </div>`
        )
        .join('');
    }

    function renderHourlyCurve(city) {
      const day = city.daily[state.selectedDayIndex] || city.daily[0];
      const delta = state.selectedDayIndex === 0 ? 0 : day.highF - city.daily[0].highF;
      const slots = city.hourlySlots.map((s) => ({
        time: s.time,
        tempF: s.tempF + delta,
        precip: Math.min(100, Math.max(0, state.selectedDayIndex === 0 ? s.precip : Math.round(day.precip * 0.8 + (s.precip % 15)))),
        windMph: s.windMph,
      }));

      document.getElementById('hourly-title').textContent = `Hourly Curve · ${day.day}`;
      const activeSlot = slots[state.selectedSlotIndex] || slots[0];
      document.getElementById('hourly-readout').textContent = `${activeSlot.time} · ${fmtTemp(activeSlot.tempF)} · ${activeSlot.precip}% precip · ${fmtWind(activeSlot.windMph)}`;

      document.querySelectorAll('.hourly-metric-btn').forEach((b) => {
        const active = b.dataset.metric === state.hourlyMetric;
        b.style.background = active ? '#7B1318' : 'transparent';
        b.style.color = active ? '#FFFFFF' : 'var(--muted)';
      });

      const values = slots.map((s) => {
        if (state.hourlyMetric === 'temp') return state.unit === 'C' ? Math.round(((s.tempF - 32) * 5) / 9) : s.tempF;
        if (state.hourlyMetric === 'precip') return s.precip;
        return state.unit === 'C' ? Math.round(s.windMph * 1.609) : s.windMph;
      });
      const minV = Math.min(...values) - 3;
      const maxV = Math.max(...values) + 3;
      const range = Math.max(1, maxV - minV);
      const pts = values.map((v, i) => ({
        x: 34 + i * 70,
        y: 108 - ((v - minV) / range) * 68,
        label: state.hourlyMetric === 'temp' ? `${v}°` : state.hourlyMetric === 'precip' ? `${v}%` : `${v}`,
      }));

      const strokeColor = state.hourlyMetric === 'temp' ? '#7B1318' : '#3B6090';
      const fillColor = state.hourlyMetric === 'temp' ? 'rgba(123, 19, 24, 0.12)' : 'rgba(59, 96, 144, 0.16)';
      const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
      const areaPath = `${linePath} L ${pts[pts.length - 1].x} 128 L ${pts[0].x} 128 Z`;

      const svg = document.getElementById('hourly-svg');
      svg.innerHTML = `
        <path d="${areaPath}" fill="${fillColor}" />
        <path d="${linePath}" fill="none" stroke="${strokeColor}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" />
        ${pts.map((p, i) => {
          const active = i === state.selectedSlotIndex;
          return `<g data-svg-idx="${i}" class="cursor-pointer">
            <circle cx="${p.x}" cy="${p.y}" r="${active ? 6 : 4}" fill="${active ? strokeColor : '#FFFFFF'}" stroke="${strokeColor}" stroke-width="2.2" />
            <text x="${p.x}" y="${p.y - 12}" text-anchor="middle" font-family="Space Mono, monospace" font-size="11" font-weight="${active ? 700 : 400}" fill="currentColor">${p.label}</text>
          </g>`;
        }).join('')}
      `;
      svg.querySelectorAll('[data-svg-idx]').forEach((g) =>
        g.addEventListener('click', () => {
          state.selectedSlotIndex = Number(g.dataset.svgIdx);
          renderHourlyCurve(city);
        })
      );

      const slotsEl = document.getElementById('hourly-slots');
      slotsEl.innerHTML = slots
        .map((s, i) => {
          const active = i === state.selectedSlotIndex;
          const valLabel = state.hourlyMetric === 'temp' ? fmtTemp(s.tempF) : state.hourlyMetric === 'precip' ? `${s.precip}%` : `${state.unit === 'C' ? Math.round(s.windMph * 1.609) : s.windMph}`;
          return `<button data-slot-idx="${i}" class="min-w-[60px] sm:min-w-0 rounded-xl p-2.5 text-center cursor-pointer transition-colors shrink-0"
            style="background:${active ? '#7B1318' : 'var(--tile)'}; color:${active ? '#FFFFFF' : 'var(--ink)'};">
            <div class="font-mono text-[11px] opacity-80 tabular">${s.time.slice(0, 2)}h</div>
            <div class="font-mono text-xs font-bold mt-1 tabular">${valLabel}</div>
          </button>`;
        })
        .join('');
      slotsEl.querySelectorAll('[data-slot-idx]').forEach((b) =>
        b.addEventListener('click', () => {
          state.selectedSlotIndex = Number(b.dataset.slotIdx);
          renderHourlyCurve(city);
        })
      );
    }

    function renderRadarDesk() {
      const st = getActiveRadarStation();
      document.getElementById('radar-desk-title').textContent = st.title;
      document.getElementById('radar-coord-pill').textContent = st.coords;
      document.getElementById('radar-zoom-label').textContent = `${state.radarZoom.toFixed(1)}x`;
      document.getElementById('storm-count-badge').textContent = `${st.cells.length} Active`;
      document.getElementById('radar-status-time').textContent = `Live · ${getLocalTime(getActiveCity().timezone)}`;

      const offEl = document.getElementById('radar-offset-pills');
      offEl.innerHTML = [-60, -30, 0, 30, 60, 90]
        .map((off) => {
          const active = state.radarOffset === off;
          const label = off === 0 ? 'Live' : off > 0 ? `+${off}m` : `${off}m`;
          return `<button data-off="${off}" class="pill-btn px-3 py-1.5 font-mono text-xs font-semibold cursor-pointer"
            style="background:${active ? '#3B6090' : 'var(--tile)'}; color:${active ? '#FFFFFF' : 'var(--muted)'};">${label}</button>`;
        })
        .join('');
      offEl.querySelectorAll('[data-off]').forEach((b) =>
        b.addEventListener('click', () => {
          state.radarOffset = Number(b.dataset.off);
          renderRadarDesk();
          drawFullRadar();
        })
      );

      const cellsList = document.getElementById('storm-cells-list');
      cellsList.innerHTML = st.cells
        .map((cell) => {
          const active = state.radarFocusCell === cell.id;
          return `<button data-cell="${cell.id}" class="w-full p-3.5 rounded-xl border text-left cursor-pointer transition-colors"
            style="background:${active ? 'var(--tile)' : 'var(--card)'}; border-color:${active ? '#7B1318' : 'var(--border)'};">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-semibold">${cell.name}</span>
              <span class="font-mono text-[11px] tabular" style="color:#7B1318;">${cell.dbz} dBZ · ${cell.label}</span>
            </div>
            <div class="text-xs mt-1" style="color:var(--muted);">${cell.move}</div>
          </button>`;
        })
        .join('');
      cellsList.querySelectorAll('[data-cell]').forEach((b) =>
        b.addEventListener('click', () => {
          state.radarFocusCell = b.dataset.cell;
          renderRadarDesk();
          drawFullRadar();
        })
      );

      document.getElementById('metar-list').innerHTML = st.metar
        .map(
          (m) => `
          <div class="isobar-tile p-3.5 flex items-center justify-between gap-2">
            <div>
              <div class="font-mono text-xs font-bold">${m.icao}</div>
              <div class="text-xs" style="color:var(--muted);">${m.name}</div>
            </div>
            <div class="text-right font-mono text-[11px] tabular">
              <div class="font-bold">${m.wind}</div>
              <div style="color:var(--muted);">${m.pressure}</div>
            </div>
          </div>`
        )
        .join('');

      drawFullRadar();
    }

    function renderCitiesView() {
      const q = state.cityFilter.trim().toLowerCase();
      let list = state.cities.filter((c) => c.name.toLowerCase().includes(q) || c.icao.toLowerCase().includes(q));
      if (state.citySort === 'warmest') list.sort((a, b) => b.tempF - a.tempF);
      if (state.citySort === 'cleanest') list.sort((a, b) => a.aqi - b.aqi);

      const grid = document.getElementById('cities-grid');
      grid.innerHTML = list
        .map((c) => {
          const isCustom = !BASELINE_CITIES.some((b) => b.id === c.id);
          return `
          <div data-open-city="${c.id}" class="isobar-card p-5 cursor-pointer hover:-translate-y-0.5 transition-all relative group">
            ${isCustom && !c.isLive ? `<button data-remove-city="${c.id}" class="absolute top-3 right-3 w-6 h-6 rounded-full text-xs border opacity-80 sm:opacity-0 group-hover:opacity-100 cursor-pointer flex items-center justify-center" style="background:var(--tile); border-color:var(--border);" title="Remove city">×</button>` : ''}
            <div class="flex items-start justify-between gap-3 mb-3">
              <div>
                <h3 class="font-display font-bold text-lg leading-tight">${c.isLive ? '● ' : ''}${c.name}</h3>
                <div class="font-mono text-[11px] mt-0.5 tabular" style="color:var(--muted);">${c.icao} · ${getLocalTime(c.timezone)} ${c.tzLabel || ''}</div>
              </div>
              <div class="flex items-center gap-2 shrink-0 pr-2">
                <span style="color:#3B6090;">${getWeatherSVG(c.wmo, 'w-7 h-7')}</span>
                <span class="font-display font-bold text-2xl tabular">${fmtTemp(c.tempF)}</span>
              </div>
            </div>
            <div class="flex items-center justify-between text-xs mb-3">
              <span style="color:var(--muted);">${c.condition}</span>
              <span class="font-mono tabular" style="color:var(--muted);">H: ${fmtTemp(c.highF)} · L: ${fmtTemp(c.lowF)}</span>
            </div>
            <div class="grid grid-cols-3 gap-2 mb-3.5">
              ${c.daily.slice(1, 4).map((d) => `
                <div class="isobar-tile py-2.5 text-center">
                  <div class="text-[11px] font-medium" style="color:var(--muted);">${d.day}</div>
                  <div class="flex justify-center my-1" style="color:#3B6090;">${getWeatherSVG(d.wmo, 'w-4 h-4')}</div>
                  <div class="font-mono text-xs font-bold tabular">${fmtTemp(d.highF)}</div>
                </div>`).join('')}
            </div>
            <div class="flex items-center justify-between gap-2 pt-1">
              <span class="pill-btn px-2.5 py-0.5 text-[11px] font-semibold" style="background:#A7EFF3; color:#004548;">
                ${c.packing || derivePacking(c.tempF, 0)}
              </span>
              <span class="font-mono text-[11px] tabular" style="color:${aqiTier(c.aqi).color};">
                ${c.aqi} AQI · ${c.windDir} ${fmtWind(c.windMph)}
              </span>
            </div>
          </div>`;
        })
        .join('');

      grid.querySelectorAll('[data-remove-city]').forEach((btn) =>
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const id = btn.dataset.removeCity;
          state.cities = state.cities.filter((c) => c.id !== id);
          if (state.activeCityId === id) state.activeCityId = state.cities[0].id;
          persistState();
          renderAll();
        })
      );

      grid.querySelectorAll('[data-open-city]').forEach((card) =>
        card.addEventListener('click', () => {
          selectCity(card.dataset.openCity);
          switchView('forecast');
        })
      );
    }

    function renderAll() {
      applyTheme();
      renderHeader();
      document.getElementById('view-forecast').classList.toggle('hidden', state.view !== 'forecast');
      document.getElementById('view-radar').classList.toggle('hidden', state.view !== 'radar');
      document.getElementById('view-cities').classList.toggle('hidden', state.view !== 'cities');

      if (state.view === 'forecast') {
        renderForecastView();
        setTimeout(drawMiniRadar, 20);
      } else if (state.view === 'radar') {
        renderRadarDesk();
      } else {
        renderCitiesView();
      }
    }

    function switchView(view) {
      state.view = view;
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function selectCity(id) {
      state.activeCityId = id;
      state.selectedDayIndex = 0;
      state.selectedSlotIndex = 1;
      persistState();
      renderAll();
      refreshCityFromAPI(getActiveCity());
    }

    /*************************************************************************
     * 7. HTML5 CANVAS DOPPLER RADAR
     *************************************************************************/
    let animTick = 0;

    function drawMiniRadar() {
      const canvas = document.getElementById('mini-radar-canvas');
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      const w = rect.width, h = rect.height;

      ctx.fillStyle = state.dark ? '#231A19' : '#FAF1F0';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = state.dark ? 'rgba(255,255,255,0.05)' : 'rgba(139,113,111,0.14)';
      for (let x = 0; x < w; x += 28) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 28) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      const cx = w * 0.54, cy = h * 0.5;
      ctx.strokeStyle = 'rgba(59, 96, 144, 0.28)';
      ctx.setLineDash([3, 3]);
      [34, 68, 102].forEach((r) => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); });
      ctx.setLineDash([]);

      const shift = Math.sin(animTick * 0.025) * 18;
      if (state.miniLayer === 'precip') {
        const blob = (x, y, rx, ry, rot) => {
          ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
          ctx.fillStyle = 'rgba(59,96,144,0.42)';
          ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(123,19,24,0.48)';
          ctx.beginPath(); ctx.ellipse(0, 0, rx * 0.5, ry * 0.48, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        };
        blob(w * 0.36 + shift, h * 0.58 - shift * 0.35, 42, 22, -0.35);
        blob(w * 0.68 + shift * 0.7, h * 0.38 - shift * 0.2, 28, 14, -0.45);
      } else if (state.miniLayer === 'wind') {
        ctx.strokeStyle = 'rgba(59,96,144,0.68)';
        ctx.lineWidth = 1.4;
        for (let y = 24; y < h; y += 30) for (let x = 24; x < w; x += 36) {
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 14, y - 5); ctx.stroke();
        }
      } else {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, 'rgba(59,96,144,0.28)'); g.addColorStop(1, 'rgba(123,19,24,0.32)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      }

      ctx.fillStyle = '#7B1318';
      ctx.beginPath(); ctx.arc(cx, cy, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = state.dark ? '#F4DDDB' : '#241918';
      ctx.font = '700 10px "Space Mono", monospace';
      ctx.fillText(getActiveCity().shortName.slice(0, 4).toUpperCase(), cx + 7, cy + 3);
    }

    function drawFullRadar() {
      const canvas = document.getElementById('full-radar-canvas');
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      const w = rect.width, h = rect.height;

      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(state.radarZoom, state.radarZoom);
      ctx.translate(-w / 2, -h / 2);

      ctx.fillStyle = state.dark ? '#1C222B' : '#EFF4FC';
      ctx.fillRect(-100, -100, w + 200, h + 200);

      ctx.fillStyle = state.dark ? '#2A1F1E' : '#FAF3F2';
      ctx.strokeStyle = state.dark ? 'rgba(223,191,189,0.28)' : 'rgba(87,65,64,0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(w * 0.25, -10);
      ctx.quadraticCurveTo(w * 0.34, h * 0.35, w * 0.38, h * 0.5);
      ctx.quadraticCurveTo(w * 0.42, h * 0.72, w * 0.56, h + 10);
      ctx.lineTo(w + 10, h + 10); ctx.lineTo(w + 10, -10); ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.strokeStyle = 'rgba(139,113,111,0.12)';
      for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
      for (let y = 0; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }

      const cx = w * 0.5, cy = h * 0.5;
      ctx.strokeStyle = 'rgba(59,96,144,0.3)';
      ctx.setLineDash([4, 4]);
      [70, 130, 190].forEach((r) => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); });
      ctx.setLineDash([]);

      const st = getActiveRadarStation();
      const offsetShift = (state.radarOffset / 90) * 34 + (state.radarPlaying ? Math.sin(animTick * 0.02) * 14 : 0);

      if (state.radarLayer === 'precip') {
        st.cells.forEach((cell) => {
          const px = w * cell.x + offsetShift;
          const py = h * cell.y - offsetShift * 0.35;
          ctx.save(); ctx.translate(px, py); ctx.rotate(-0.32);
          ctx.fillStyle = 'rgba(59,96,144,0.38)';
          ctx.beginPath(); ctx.ellipse(0, 0, 68, 32, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(123,19,24,0.45)';
          ctx.beginPath(); ctx.ellipse(0, 0, 34, 16, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();

          const focused = state.radarFocusCell === cell.id;
          ctx.fillStyle = focused ? '#7B1318' : '#FFFFFF';
          ctx.strokeStyle = '#7B1318';
          ctx.lineWidth = focused ? 2.5 : 1.8;
          ctx.beginPath(); ctx.arc(px, py, focused ? 7 : 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = state.dark ? '#F4DDDB' : '#241918';
          ctx.font = '700 11px "Space Mono", monospace';
          ctx.fillText(cell.id, px + 10, py + 4);
        });
      }

      if (state.radarLayer === 'wind' || state.radarLayer === 'precip') {
        ctx.strokeStyle = state.radarLayer === 'wind' ? 'rgba(59,96,144,0.85)' : 'rgba(123,19,24,0.28)';
        ctx.lineWidth = 1.4;
        for (let y = 36; y < h; y += 44) for (let x = 36; x < w; x += 52) {
          ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 18, y - 6); ctx.stroke();
        }
      }

      if (state.radarLayer === 'pressure') {
        const baseP = st.pressureHpa || 1012;
        ctx.strokeStyle = 'rgba(59,96,144,0.65)';
        ctx.lineWidth = 1.6;
        [0, 4, 8, 12].forEach((d, i) => {
          ctx.beginPath();
          ctx.ellipse(cx - 20, cy + 10, 70 + i * 48, 52 + i * 36, -0.25, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = '#3B6090';
          ctx.font = '700 10px "Space Mono", monospace';
          ctx.fillText(`${baseP + d}`, cx + 45 + i * 42, cy);
        });
      }

      ctx.fillStyle = '#7B1318';
      ctx.beginPath(); ctx.arc(cx, cy, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = state.dark ? '#F4DDDB' : '#241918';
      ctx.font = '700 11px "Space Grotesk", sans-serif';
      ctx.fillText(st.centerLabel, cx + 9, cy + 4);

      ctx.restore();
    }

    function animateRadarLoop() {
      animTick++;
      if (state.view === 'forecast' && state.miniPlaying) {
        drawMiniRadar();
        if (animTick % 45 === 0) {
          state.miniFrame = (state.miniFrame + 1) % 4;
          document.getElementById('mini-radar-frame').textContent = `Frame ${state.miniFrame + 1} / 4`;
        }
      }
      if (state.view === 'radar' && state.radarPlaying) drawFullRadar();
      requestAnimationFrame(animateRadarLoop);
    }

    /*************************************************************************
     * 8. JSON INSPECTOR MODAL
     *************************************************************************/
    function renderJsonModal() {
      const city = getActiveCity();
      const cache = rawJsonCache[city.id] || {};
      document.getElementById('json-modal-sub').textContent = `${city.name} (${city.icao})`;
      document.querySelectorAll('.json-tab').forEach((b) => {
        const active = b.dataset.jsonTab === state.jsonTab;
        b.style.background = active ? '#7B1318' : '#291D1C';
        b.style.color = active ? '#FFFFFF' : '#DFBFBD';
      });
      const pre = document.getElementById('json-modal-pre');
      if (state.jsonTab === 'forecast') {
        pre.textContent = JSON.stringify(cache.forecast || { note: 'Baseline showcase data active. Live JSON loads once Open-Meteo responds.' }, null, 2);
      } else if (state.jsonTab === 'aqi') {
        pre.textContent = JSON.stringify(cache.aqi || { note: 'Awaiting live Air Quality response.' }, null, 2);
      } else {
        pre.textContent = JSON.stringify(cache.endpoints || { forecast: 'https://api.open-meteo.com/v1/forecast', airQuality: 'https://air-quality-api.open-meteo.com/v1/air-quality' }, null, 2);
      }
    }

    /*************************************************************************
     * 9. EVENT LISTENERS
     *************************************************************************/
    document.querySelectorAll('.nav-tab, .mobile-nav-tab').forEach((btn) =>
      btn.addEventListener('click', () => switchView(btn.dataset.view))
    );
    document.getElementById('brand-home-btn').addEventListener('click', () => switchView('forecast'));
    document.getElementById('expand-radar-btn').addEventListener('click', () => switchView('radar'));

    document.getElementById('unit-f').addEventListener('click', () => { state.unit = 'F'; persistState(); renderAll(); });
    document.getElementById('unit-c').addEventListener('click', () => { state.unit = 'C'; persistState(); renderAll(); });
    document.getElementById('theme-toggle').addEventListener('click', () => { state.dark = !state.dark; persistState(); renderAll(); });
    document.getElementById('toggle-mobile-days').addEventListener('click', () => { state.showAllMobileDays = !state.showAllMobileDays; renderForecastView(); });

    // Live Location Popover & Actions
    const locPopover = document.getElementById('locate-popover');
    document.getElementById('locate-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      locPopover.classList.toggle('hidden');
      renderLocateUI();
    });
    document.addEventListener('click', (e) => {
      if (!locPopover.contains(e.target) && e.target.id !== 'locate-btn') locPopover.classList.add('hidden');
    });
    document.getElementById('btn-refresh-gps').addEventListener('click', requestGPSLocation);
    document.getElementById('btn-ip-fallback').addEventListener('click', requestIPLocation);
    document.getElementById('banner-ip-btn').addEventListener('click', requestIPLocation);
    document.getElementById('banner-dismiss-btn').addEventListener('click', () => document.getElementById('location-banner').classList.add('hidden'));
    document.getElementById('toggle-auto-locate').addEventListener('change', (e) => {
      state.autoLocate = e.target.checked;
      persistState();
    });

    // Hourly & Radar Controls
    document.querySelectorAll('.hourly-metric-btn').forEach((b) =>
      b.addEventListener('click', () => { state.hourlyMetric = b.dataset.metric; renderHourlyCurve(getActiveCity()); })
    );
    document.querySelectorAll('.mini-layer-btn').forEach((b) =>
      b.addEventListener('click', () => { state.miniLayer = b.dataset.miniLayer; renderForecastView(); drawMiniRadar(); })
    );
    document.getElementById('mini-radar-play').addEventListener('click', () => {
      state.miniPlaying = !state.miniPlaying;
      document.querySelector('#mini-radar-play span').textContent = state.miniPlaying ? 'Pause Loop' : 'Play Radar Loop';
    });
    document.getElementById('full-radar-play').addEventListener('click', () => {
      state.radarPlaying = !state.radarPlaying;
      document.querySelector('#full-radar-play span').textContent = state.radarPlaying ? 'Pause Animation' : 'Play Animation';
    });
    document.getElementById('radar-zoom-in').addEventListener('click', () => { state.radarZoom = Math.min(2.0, +(state.radarZoom + 0.2).toFixed(1)); renderRadarDesk(); });
    document.getElementById('radar-zoom-out').addEventListener('click', () => { state.radarZoom = Math.max(0.8, +(state.radarZoom - 0.2).toFixed(1)); renderRadarDesk(); });
    document.getElementById('city-filter-input').addEventListener('input', (e) => { state.cityFilter = e.target.value; renderCitiesView(); });

    // Add City Modal
    const addModal = document.getElementById('add-city-modal');
    const openAdd = () => { addModal.classList.remove('hidden'); addModal.classList.add('flex'); };
    const closeAdd = () => { addModal.classList.add('hidden'); addModal.classList.remove('flex'); };
    document.getElementById('open-add-city').addEventListener('click', openAdd);
    document.getElementById('open-add-city-mobile').addEventListener('click', openAdd);
    document.getElementById('close-add-city').addEventListener('click', closeAdd);
    addModal.addEventListener('click', (e) => { if (e.target === addModal) closeAdd(); });

    document.getElementById('geo-search-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const q = document.getElementById('geo-search-input').value.trim();
      const resBox = document.getElementById('geo-results');
      if (!q) return;
      resBox.innerHTML = `<div class="text-xs font-mono py-2" style="color:var(--muted);">Searching Open-Meteo...</div>`;
      try {
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=5&language=en`);
        const data = await res.json();
        if (!data.results || data.results.length === 0) {
          resBox.innerHTML = `<div class="text-xs py-2" style="color:#BA1A1A;">No cities found. Try another spelling.</div>`;
          return;
        }
        resBox.innerHTML = data.results
          .map((r, i) => `
            <button data-geo-idx="${i}" class="w-full isobar-tile p-3 flex items-center justify-between text-left cursor-pointer hover:opacity-90">
              <div>
                <div class="text-sm font-semibold">${r.name}${r.country_code ? `, ${r.country_code}` : ''}</div>
                <div class="text-[11px] font-mono" style="color:var(--muted);">${r.admin1 || r.country || ''} · ${r.latitude.toFixed(2)}, ${r.longitude.toFixed(2)}</div>
              </div>
              <span class="text-xs font-semibold" style="color:#7B1318;">Add +</span>
            </button>`)
          .join('');
        resBox.querySelectorAll('[data-geo-idx]').forEach((btn) =>
          btn.addEventListener('click', () => {
            const pick = data.results[Number(btn.dataset.geoIdx)];
            const newId = `${pick.name.toLowerCase().replace(/[^a-z0-9]/g, '')}-${Math.round(pick.latitude)}`;
            if (!state.cities.some((c) => c.id === newId)) {
              const clone = JSON.parse(JSON.stringify(BASELINE_CITIES[0]));
              clone.id = newId;
              clone.name = `${pick.name}${pick.country_code ? `, ${pick.country_code}` : ''}`;
              clone.shortName = pick.name;
              clone.icao = pick.country_code ? `${pick.country_code.slice(0, 2)}${pick.name.slice(0, 2).toUpperCase()}` : 'WX01';
              clone.timezone = pick.timezone || 'UTC';
              clone.lat = pick.latitude;
              clone.lon = pick.longitude;
              clone.advisory = 'Live Station';
              state.cities.push(clone);
            }
            closeAdd();
            selectCity(newId);
            switchView('forecast');
          })
        );
      } catch (_) {
        resBox.innerHTML = `<div class="text-xs py-2" style="color:#BA1A1A;">Could not reach geocoding service.</div>`;
      }
    });

    // JSON Inspector Modal
    const jsonModal = document.getElementById('json-modal');
    document.getElementById('open-json-modal').addEventListener('click', () => {
      renderJsonModal();
      jsonModal.classList.remove('hidden');
      jsonModal.classList.add('flex');
    });
    document.getElementById('close-json-modal').addEventListener('click', () => {
      jsonModal.classList.add('hidden');
      jsonModal.classList.remove('flex');
    });
    jsonModal.addEventListener('click', (e) => {
      if (e.target === jsonModal) { jsonModal.classList.add('hidden'); jsonModal.classList.remove('flex'); }
    });
    document.querySelectorAll('.json-tab').forEach((b) =>
      b.addEventListener('click', () => { state.jsonTab = b.dataset.jsonTab; renderJsonModal(); })
    );
    document.getElementById('copy-json-btn').addEventListener('click', () => {
      const ta = document.createElement('textarea');
      ta.value = document.getElementById('json-modal-pre').textContent;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      const btn = document.getElementById('copy-json-btn');
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = 'Copy JSON'; }, 1400);
    });

    window.addEventListener('resize', () => {
      renderHeader();
      if (state.view === 'forecast') { renderForecastView(); drawMiniRadar(); }
      if (state.view === 'radar') drawFullRadar();
    });

    window.onload = () => {
      renderAll();
      animateRadarLoop();
      refreshCityFromAPI(getActiveCity());
      if (state.autoLocate) requestGPSLocation();
    };
  