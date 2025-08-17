const weatherApi = {
  key: "8a4f8d802f3cea5a25b1c38789e23b58",
  baseUrl: "https://api.openweathermap.org/data/2.5/weather",
};

const textInput = document.getElementById("input-box");
const hTemp = document.getElementById("temp");
const pDate = document.getElementById("date");
const pMinMax = document.getElementById("min-max");
const pWeather = document.getElementById("weather");
const pHumidity = document.getElementById("humidity");
const pWind = document.getElementById("wind");
const pPressure = document.getElementById("pressure");
const hCity = document.getElementById("city");
const divWeatherBody = document.getElementById("weather-body");
const divErrorMessage = document.getElementById("error-message");

// Enter key listener
textInput.addEventListener("keypress", async (event) => {
  if (event.key === "Enter") {
    await getWeatherReport(event.target.value);
  }
});

// Search icon click listener
const searchIcon = document.getElementById("search-icon");
searchIcon.addEventListener("click", async () => {
  await getWeatherReport(textInput.value);
});

// Fetch weather
async function getWeatherReport(city) {
  try {
    const response = await fetch(
      `${weatherApi.baseUrl}?q=${city}&appid=${weatherApi.key}&units=metric`
    );
    const data = await response.json();

    if (data.cod !== 200) {
      divWeatherBody.classList.add("d-none");
      divErrorMessage.classList.remove("d-none");
      clearWeatherDisplay();
      return;
    }

    showWeatherReport(data);
    divWeatherBody.classList.remove("d-none");
    divErrorMessage.classList.add("d-none");
  } catch (error) {
    console.log(`error: ${error}`);
    divWeatherBody.classList.add("d-none");
    divErrorMessage.classList.remove("d-none");
    clearWeatherDisplay();
  }
}

function showWeatherReport(weather) {
  hCity.innerText = `${weather.name}, ${weather.sys.country}`;
  pDate.innerText = formatDate(new Date());
  hTemp.innerText = `${Math.round(weather.main.temp)} °C`;
  pMinMax.innerText = `${Math.round(weather.main.temp_min)} °C / ${Math.round(weather.main.temp_max)} °C`;
  pWeather.innerText = weather.weather[0].main;
  pHumidity.innerText = `Humidity: ${weather.main.humidity}%`;
  pPressure.innerText = `Pressure: ${weather.main.pressure} hPa`;
  pWind.innerText = `Wind: ${weather.wind.speed} m/s`;

  updateBackground(weather.weather[0].main);
}

// Date formatting
function formatDate(date) {
  const obj = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  return date.toLocaleDateString(undefined, obj);
}

// Background image based on weather
function updateBackground(weatherType) {
  const background = {
    Clear: "images/clear.jpg",
    Clouds: "images/clouds.jpg",
    Haze: "images/clouds.jpg",
    Rain: "images/rain.jpg",
    Thunderstorm: "images/thunder.jpg",
    Sunny: "images/sunny.jpg",
    Snow: "images/snow.jpg",
  };
  document.body.style.backgroundImage = `url('${background[weatherType] || "images/clear.jpg"}')`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
}

// Reset display if error
function clearWeatherDisplay() {
  hCity.innerText = "";
  pDate.innerText = "";
  hTemp.innerText = "";
  pMinMax.innerText = "";
  pWeather.innerText = "";
  pHumidity.innerText = "";
  pPressure.innerText = "";
  pWind.innerText = "";
}
