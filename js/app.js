const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherContainer = document.getElementById("weatherContainer");
const loading = document.getElementById("loading");
const errorMessage = document.getElementById("errorMessage");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const weatherIcon = document.getElementById("weatherIcon");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("windSpeed");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const country = document.getElementById("country");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");

async function fetchWeather(city) {

    if (!city.trim()) {
        showError("Please enter a city name.");
        return;
    }

    loading.classList.remove("hidden");
    weatherContainer.classList.add("hidden");
    errorMessage.classList.add("hidden");

    try {

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
        );

        if (!response.ok) {

            if (response.status === 404) {
                throw new Error("City not found.");
            }

            throw new Error("Unable to fetch weather data.");
        }

        const data = await response.json();

        renderWeather(data);

    }
    catch (error) {
        showError(error.message);
    }
    finally {
        loading.classList.add("hidden");
    }
}

function renderWeather(data) {

    cityName.textContent =
        `${data.name}`;

    country.textContent =
        data.sys.country;

    temperature.textContent =
        `${Math.round(data.main.temp)}°C`;

    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°C`;

    humidity.textContent =
        `${data.main.humidity}%`;

    windSpeed.textContent =
        `${data.wind.speed} m/s`;

    pressure.textContent =
        `${data.main.pressure} hPa`;

    visibility.textContent =
        `${data.visibility / 1000} km`;

    description.textContent =
        `${data.weather[0].main} - ${data.weather[0].description}`;

    weatherIcon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    weatherIcon.alt =
        data.weather[0].description;

    sunrise.textContent =
        convertTime(data.sys.sunrise);

    sunset.textContent =
        convertTime(data.sys.sunset);

    weatherContainer.classList.remove("hidden");
}

function convertTime(unixTime) {

    const date = new Date(unixTime * 1000);

    return date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function showError(message) {

    errorMessage.textContent = message;

    errorMessage.classList.remove("hidden");

    weatherContainer.classList.add("hidden");
}

searchBtn.addEventListener(
    "click",
    () => {
        fetchWeather(cityInput.value);
    }
);

cityInput.addEventListener(
    "keypress",
    (event) => {

        if (event.key === "Enter") {
            fetchWeather(cityInput.value);
        }
    }
);

fetchWeather("Dharwad");