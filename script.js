const cityInput = document.getElementById('city-input');
const searchForm = document.getElementById('search-form');
const errorMessage = document.getElementById('error-message');
const loadingState = document.getElementById('loading');
const weatherData = document.getElementById('weather-data');
const themeSwitch = document.getElementById('theme-switch');

// Weather DOM elements
const cityNameEl = document.getElementById('city-name');
const dateTimeEl = document.getElementById('date-time');
const weatherIconEl = document.getElementById('weather-icon');
const tempValueEl = document.getElementById('temp-value');
const weatherConditionEl = document.getElementById('weather-condition');
const windSpeedEl = document.getElementById('wind-speed');
const humidityEl = document.getElementById('humidity');
const pressureEl = document.getElementById('pressure');

// WMO Weather interpretation codes (Open-Meteo)
const weatherCodes = {
    0: { condition: 'Clear sky', icon: 'sun', class: 'clear-weather' },
    1: { condition: 'Mainly clear', icon: 'sun-cloud', class: 'clear-weather' },
    2: { condition: 'Partly cloudy', icon: 'cloud-sun', class: 'cloudy-weather' },
    3: { condition: 'Overcast', icon: 'cloud', class: 'cloudy-weather' },
    45: { condition: 'Fog', icon: 'fog', class: 'cloudy-weather' },
    48: { condition: 'Depositing rime fog', icon: 'fog', class: 'cloudy-weather' },
    51: { condition: 'Drizzle: Light', icon: 'drizzle', class: 'rain-weather' },
    53: { condition: 'Drizzle: Moderate', icon: 'drizzle', class: 'rain-weather' },
    55: { condition: 'Drizzle: Dense', icon: 'drizzle', class: 'rain-weather' },
    56: { condition: 'Freezing Drizzle: Light', icon: 'drizzle', class: 'rain-weather' },
    57: { condition: 'Freezing Drizzle: Dense', icon: 'drizzle', class: 'rain-weather' },
    61: { condition: 'Rain: Slight', icon: 'rain', class: 'rain-weather' },
    63: { condition: 'Rain: Moderate', icon: 'rain', class: 'rain-weather' },
    65: { condition: 'Rain: Heavy', icon: 'rain', class: 'rain-weather' },
    66: { condition: 'Freezing Rain: Light', icon: 'rain', class: 'rain-weather' },
    67: { condition: 'Freezing Rain: Heavy', icon: 'rain', class: 'rain-weather' },
    71: { condition: 'Snow fall: Slight', icon: 'snow', class: 'snow-weather' },
    73: { condition: 'Snow fall: Moderate', icon: 'snow', class: 'snow-weather' },
    75: { condition: 'Snow fall: Heavy', icon: 'snow', class: 'snow-weather' },
    77: { condition: 'Snow grains', icon: 'snow', class: 'snow-weather' },
    80: { condition: 'Rain showers: Slight', icon: 'rain', class: 'rain-weather' },
    81: { condition: 'Rain showers: Moderate', icon: 'rain', class: 'rain-weather' },
    82: { condition: 'Rain showers: Violent', icon: 'rain', class: 'rain-weather' },
    85: { condition: 'Snow showers slight', icon: 'snow', class: 'snow-weather' },
    86: { condition: 'Snow showers heavy', icon: 'snow', class: 'snow-weather' },
    95: { condition: 'Thunderstorm', icon: 'thunderstorm', class: 'thunderstorm-weather' },
    96: { condition: 'Thunderstorm with slight hail', icon: 'thunderstorm', class: 'thunderstorm-weather' },
    99: { condition: 'Thunderstorm with heavy hail', icon: 'thunderstorm', class: 'thunderstorm-weather' },
};

// SVG icons mapping based on the condition key - Using high quality animated SVGs
const iconsMapping = {
    'sun': 'https://bmcdn.nl/assets/weather-icons/v3.0/fill/svg/clear-day.svg',
    'sun-cloud': 'https://bmcdn.nl/assets/weather-icons/v3.0/fill/svg/partly-cloudy-day.svg',
    'cloud-sun': 'https://bmcdn.nl/assets/weather-icons/v3.0/fill/svg/partly-cloudy-day.svg',
    'cloud': 'https://bmcdn.nl/assets/weather-icons/v3.0/fill/svg/cloudy.svg',
    'fog': 'https://bmcdn.nl/assets/weather-icons/v3.0/fill/svg/fog.svg',
    'drizzle': 'https://bmcdn.nl/assets/weather-icons/v3.0/fill/svg/drizzle.svg',
    'rain': 'https://bmcdn.nl/assets/weather-icons/v3.0/fill/svg/rain.svg',
    'snow': 'https://bmcdn.nl/assets/weather-icons/v3.0/fill/svg/snow.svg',
    'thunderstorm': 'https://bmcdn.nl/assets/weather-icons/v3.0/fill/svg/thunderstorms.svg'
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    // Check local storage for theme
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        themeSwitch.checked = true;
    }

    // Load default city on startup
    fetchWeather('London');
});

// Theme Toggle listener
themeSwitch.addEventListener('change', () => {
    if (themeSwitch.checked) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
    }
});

// Form Submit listener
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const city = cityInput.value.trim();
    if (city) {
        fetchWeather(city);
        cityInput.value = '';
        cityInput.blur(); // Hide keyboard on mobile
    }
});

async function fetchWeather(city) {
    showLoading();
    try {
        // Step 1: Geocoding API to get lat & lon from city name
        const geoRes = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
        
        if (!geoRes.ok) throw new Error('Network response was not ok');
        
        const geoData = await geoRes.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error('City not found');
        }

        const location = geoData.results[0];
        const { latitude, longitude, name, country } = location;

        // Step 2: Weather API to fetch real weather data
        const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,surface_pressure,wind_speed_10m&timezone=auto`);
        
        if (!weatherRes.ok) throw new Error('Network response was not ok');
        
        const weatherDataObj = await weatherRes.json();

        updateUI(name, country, weatherDataObj.current);
    } catch (error) {
        console.error('Weather Fetch Error:', error);
        showError(error.message);
    }
}

function updateUI(city, country, current) {
    // Format Date and Time
    const now = new Date();
    const options = { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' };
    dateTimeEl.textContent = now.toLocaleDateString('en-US', options);

    // Update City Name
    cityNameEl.textContent = `${city}, ${country || ''}`;
    
    // Update Temperature
    tempValueEl.textContent = Math.round(current.temperature_2m);
    
    // Get weather code details to map condition, icon, and background
    const code = current.weather_code;
    const weatherInfo = weatherCodes[code] || { condition: 'Unknown', icon: 'cloud', class: 'cloudy-weather' };
    
    weatherConditionEl.textContent = weatherInfo.condition;
    
    // Smoothly transition weather icon
    weatherIconEl.style.opacity = '0';
    setTimeout(() => {
        weatherIconEl.src = iconsMapping[weatherInfo.icon] || iconsMapping['cloud'];
        weatherIconEl.style.opacity = '1';
    }, 200);
    
    // Update Details Cards
    windSpeedEl.textContent = `${current.wind_speed_10m} km/h`;
    humidityEl.textContent = `${current.relative_humidity_2m}%`;
    pressureEl.textContent = `${current.surface_pressure} hPa`;

    // Update Background Class for dynamic styling
    document.body.className = document.body.className.replace(/(clear|cloudy|rain|snow|thunderstorm)-weather/g, '').trim();
    document.body.classList.add(weatherInfo.class);

    hideLoading();
}

function showLoading() {
    errorMessage.classList.add('hidden');
    weatherData.classList.add('hidden');
    loadingState.classList.remove('hidden');
}

function hideLoading() {
    loadingState.classList.add('hidden');
    weatherData.classList.remove('hidden');
}

function showError(msg) {
    loadingState.classList.add('hidden');
    weatherData.classList.add('hidden');
    
    if (msg === 'City not found') {
        errorMessage.textContent = 'City not found. Please try again.';
    } else {
        errorMessage.textContent = 'Network error. Please check your connection.';
    }
    
    errorMessage.classList.remove('hidden');
}
