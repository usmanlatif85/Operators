 const apikey = "696032015e471527b6535ca36b11fa7c";
 const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
 const searchbox = document.querySelector(".search input");
const searchbtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".Weather-icon");
const weatherSection = document.querySelector(".Weather");
const errorSection = document.querySelector(".error");
async function checkweather(city) {
  if (!city) {
    errorSection.style.display = "block";
    errorSection.querySelector("p").textContent = "Please enter a city name.";
    weatherSection.style.display = "none";
    return;
  }
  try {
    const response = await fetch(apiurl + encodeURIComponent(city) + `&appid=${apikey}`);
    if (!response.ok) {
      errorSection.style.display = "block";
      errorSection.querySelector("p").textContent = "City not found";
      weatherSection.style.display = "none";
      return;
    }
    const data = await response.json();
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";
  switch (data.weather[0].main) {
      case "Clouds":
        weatherIcon.src = "./assets/clouds.png";
        break;
      case "Clear":
        weatherIcon.src = "./assets/clear.png";
        break;
      case "Rain":
        weatherIcon.src = "./assets/rain.png";
        break;
      case "Drizzle":
        weatherIcon.src = "./assets/drizzle.png";
        break;
      case "Mist":
        weatherIcon.src = "./assets/mist.png";
        break;
      case "Snow":
        weatherIcon.src = "./assets/snow.png";
        break;
      default:
        weatherIcon.src = "./assets/clear.png";
    }
    weatherSection.style.display = "block";
    errorSection.style.display = "none";
  } catch (err) {
    errorSection.style.display = "block";
    errorSection.querySelector("p").textContent = "Error fetching weather data.";
    weatherSection.style.display = "none";
  }
}searchbtn.addEventListener("click", () => {
  checkweather(searchbox.value.trim());
});
searchbox.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    checkweather(searchbox.value.trim());
  }
});