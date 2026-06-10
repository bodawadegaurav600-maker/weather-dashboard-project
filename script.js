const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const errorDiv = document.getElementById('error');

async function getWeather(city) {
    try {
        errorDiv.textContent = '';

        const geoResponse = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
        );

        if (!geoResponse.ok) {
            throw new Error('Failed to fetch city data');
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error('City not found');
        }

        const { latitude, longitude, name, country } = geoData.results[0];

        const weatherResponse = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );

        if (!weatherResponse.ok) {
            throw new Error('Failed to fetch weather data');
        }

        const weatherData = await weatherResponse.json();

        renderWeather(name, country, weatherData.current_weather);

    } catch (error) {
        document.getElementById('weatherCard').classList.add('hidden');
        errorDiv.textContent = error.message;
    }
}

function renderWeather(city, country, weather) {
    document.getElementById('cityName').textContent = `${city}, ${country}`;
    document.getElementById('temp').textContent = weather.temperature;
    document.getElementById('wind').textContent = weather.windspeed;
    document.getElementById('weatherCode').textContent = weather.weathercode;
    document.getElementById('time').textContent = weather.time;

    document.getElementById('weatherCard').classList.remove('hidden');
}

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) getWeather(city);
});
