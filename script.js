const API_KEY = "YOUR_API_KEY";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const message = document.getElementById("message");

const cityName = document.getElementById("cityName");
const description = document.getElementById("description");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike = document.getElementById("feelsLike");
async function getWeather(city) {

    try {
        message.textContent = "Loading weather...";
        weatherCard.style.display = "none";

        const url =
            'https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API key}';

        const response = await fetch(url);
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("City not found.");
            }

            if (response.status === 401) {
                throw new Error("Invalid API key.");
            }

            throw new Error("Failed to fetch weather data.");
        }
        const data = await response.json();
        displayWeather(data);

        message.textContent = "";

    } catch (error) {

        console.error(error);

        message.textContent = "❌ " + error.message;
        weatherCard.style.display = "none";
    }
}
function displayWeather(data) {

    cityName.textContent = `${data.name}, ${data.sys.country}`;

    description.textContent = data.weather[0].description;

    temperature.textContent =
        Math.round(data.main.temp);

    humidity.textContent =
        data.main.humidity;

    wind.textContent =
        data.wind.speed;

    feelsLike.textContent =
        Math.round(data.main.feels_like);

    weatherCard.style.display = "block";
}
searchBtn.addEventListener("click", () => {

    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "⚠️ Please enter a city name.";
        weatherCard.style.display = "none";
        return;
    }

    getWeather(city);
});
cityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {
        searchBtn.click();
    }
});
