const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const cityName = document.getElementById('cityName');
const temp = document.getElementById('temp');
const description = document.getElementById('description');
const humidity = document.getElementById('humidity');
const wind = document.getElementById('wind');
const feelsLike = document.getElementById('feelsLike');

const cityCoords = {
    'new york': { lat: 40.7128, lon: -74.0060 },
    'london': { lat: 51.5074, lon: -0.1278 },
    'tokyo': { lat: 35.6762, lon: 139.6503 },
    'paris': { lat: 48.8566, lon: 2.3522 },
    'sydney': { lat: -33.8688, lon: 151.2093 },
    'dubai': { lat: 25.2048, lon: 55.2708 },
    'mumbai': { lat: 19.0760, lon: 72.8777 },
    'karachi': { lat: 24.8607, lon: 67.0011 },
    'lahore': { lat: 31.5497, lon: 74.3436 },
    'islamabad': { lat: 33.6844, lon: 73.0479 }
};

async function getWeather(city) {
    const normalizedCity = city.toLowerCase().trim();
    const coords = cityCoords[normalizedCity];
    
    if (!coords) {
        alert('City not found! Try: New York, London, Tokyo, Paris, Sydney, Dubai, Mumbai, Karachi, Lahore, or Islamabad');
        return;
    }
    
    try {
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m`;
        
        const response = await fetch(weatherUrl);
        const data = await response.json();
        
        const weatherCode = data.current.weather_code;
        const weatherDesc = getWeatherDescription(weatherCode);
        
        cityName.textContent = city.charAt(0).toUpperCase() + city.slice(1);
        temp.textContent = Math.round(data.current.temperature_2m);
        description.textContent = weatherDesc;
        humidity.textContent = data.current.relative_humidity_2m + '%';
        wind.textContent = data.current.wind_speed_10m + ' km/h';
        feelsLike.textContent = Math.round(data.current.apparent_temperature) + '°C';
        
    } catch (error) {
        alert('Error fetching weather data!');
    }
}

function getWeatherDescription(code) {
    const weatherCodes = {
        0: 'Clear Sky',
        1: 'Mainly Clear',
        2: 'Partly Cloudy',
        3: 'Overcast',
        45: 'Foggy',
        48: 'Rime Fog',
        51: 'Light Drizzle',
        53: 'Moderate Drizzle',
        55: 'Dense Drizzle',
        61: 'Slight Rain',
        63: 'Moderate Rain',
        65: 'Heavy Rain',
        71: 'Slight Snow',
        73: 'Moderate Snow',
        75: 'Heavy Snow',
        80: 'Rain Showers',
        81: 'Moderate Showers',
        82: 'Violent Showers',
        95: 'Thunderstorm',
        96: 'Thunderstorm with Hail',
        99: 'Severe Thunderstorm'
    };
    return weatherCodes[code] || 'Unknown';
}

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    }
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        if (city) {
            getWeather(city);
        }
    }
});

getWeather('New York');
