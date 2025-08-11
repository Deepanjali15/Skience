const apiKey = "57ad24ac4c7d4768aa685715251008";
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherDisplay = document.getElementById("weatherDisplay");

searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city) {
        getWeather(city);
    }
});

async function getWeather(city) {
    try {
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`
        );

        if (!response.ok) throw new Error("City not found");

        const data = await response.json();

        displayWeather(data);
        updateBackground(data);
        fetchFiveDayForecast(city);

    } catch (error) {
        weatherDisplay.innerHTML = `<p>Error: ${error.message}</p>`;
        clearBackgroundAnimations();
        document.getElementById('fiveDayForecast').innerHTML = '';
    }
}

function displayWeather(data) {
    weatherDisplay.innerHTML = 
        `<div class="weather-card">
            <h2>${data.location.name}, ${data.location.country}</h2>
            <img src="${data.current.condition.icon}" alt="${data.current.condition.text}">
            <p>${data.current.condition.text}</p>
            <p>Temp: ${data.current.temp_c}°C</p>
            <p>Humidity: ${data.current.humidity}%</p>
        </div>`;
}

function clearBackgroundAnimations() {
    const container = document.getElementById('backgroundAnimation');
    container.innerHTML = '';
}

function createRaindrops() {
    const container = document.getElementById('backgroundAnimation');
    container.innerHTML = '';

    for (let i = 0; i < 50; i++) {
        const drop = document.createElement('div');
        drop.classList.add('raindrop');
        drop.style.left = Math.random() * 100 + 'vw';
        drop.style.animationDuration = (0.5 + Math.random()) + 's';
        drop.style.animationDelay = (Math.random() * 2) + 's';
        container.appendChild(drop);
    }
}

function updateBackground(data) {
    const condition = data.current.condition.text.toLowerCase();
    const isDay = data.current.is_day;

    document.body.classList.remove(
        "sunny-day",
        "clear-night",
        "rainy",
        "snowy",
        "cloudy"
    );

    clearBackgroundAnimations();

    if (condition.includes("sunny") || condition.includes("clear")) {
        if (isDay) {
            document.body.classList.add("sunny-day");
        } else {
            document.body.classList.add("clear-night");
        }
    } else if (condition.includes("rain") || condition.includes("drizzle")) {
        document.body.classList.add("rainy");
        createRaindrops();
    } else if (condition.includes("snow")) {
        document.body.classList.add("snowy");
    } else if (condition.includes("cloud")) {
        document.body.classList.add("cloudy");
    } else {
        if (isDay) {
            document.body.classList.add("sunny-day");
        } else {
            document.body.classList.add("clear-night");
        }
    }
}

async function fetchFiveDayForecast(city) {
    try {
        const response = await fetch(
            `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=5`
        );
        if (!response.ok) throw new Error("Forecast not found");

        const data = await response.json();
        displayFiveDayForecast(data.forecast.forecastday);
    } catch (error) {
        document.getElementById('fiveDayForecast').innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
    }
}

function displayFiveDayForecast(days) {
    const container = document.getElementById('fiveDayForecast');
    container.innerHTML = `<div class="five-day-container"></div>`;
    const fiveDayContainer = container.querySelector('.five-day-container');

    days.forEach(day => {
        const card = document.createElement('div');
        card.className = 'five-day-card';
        card.innerHTML = 
            `<h4>${new Date(day.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</h4>
            <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}" />
            <p>${day.day.condition.text}</p>
            <p>Avg: ${day.day.avgtemp_c}°C</p>
            <p>Max: ${day.day.maxtemp_c}°C</p>
            <p>Min: ${day.day.mintemp_c}°C</p>`;
        fiveDayContainer.appendChild(card);
    });
}
