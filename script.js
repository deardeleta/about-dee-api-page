// Button elements
const aboutBtn = document.getElementById("aboutBtn");
const weatherBtn = document.getElementById("weatherBtn");
const coffeeBtn = document.getElementById("coffeeBtn");

// Section elements
const aboutSection = document.getElementById("aboutSection");
const weatherSection = document.getElementById("weatherSection");
const coffeeSection = document.getElementById("coffeeSection");


// Hide or show content based on button clicked 
function hideAllSections() {
  aboutSection.classList.remove("active");
  weatherSection.classList.remove("active");
  coffeeSection.classList.remove("active");
}

aboutBtn.addEventListener("click", () => {
  hideAllSections();
  aboutSection.classList.add("active");
});

weatherBtn.addEventListener("click", () => {
  hideAllSections();
  weatherSection.classList.add("active");
  getWeather();
});

coffeeBtn.addEventListener("click", () => {
  hideAllSections();
  coffeeSection.classList.add("active");
  getCoffee();
});

// Fetch and show weather content 

function getWeather() {
  const weatherResult = document.getElementById("weatherResult");

  weatherResult.innerHTML = "Loading Baltimore weather...";

  fetch("https://api.open-meteo.com/v1/forecast?latitude=39.2904&longitude=-76.6122&current=temperature_2m,weather_code,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph")
    .then((response) => response.json())
    .then((data) => {
      const current = data.current;

      let weatherDescription = "";

// Translate weather code to weather description 
switch (current.weather_code) {
  case 0:
    weatherDescription = "Clear sky";
    break;
  case 1:
  case 2:
  case 3:
    weatherDescription = "Partly cloudy";
    break;
  case 45:
  case 48:
    weatherDescription = "Foggy";
    break;
  case 51:
  case 53:
  case 55:
    weatherDescription = "Drizzle";
    break;
  case 61:
  case 63:
  case 65:
    weatherDescription = "Rainy";
    break;
  case 71:
  case 73:
  case 75:
    weatherDescription = "Snow";
    break;
  default:
    weatherDescription = "Weather unavailable";
}

      weatherResult.innerHTML = `
        <p><strong>Temperature:</strong> ${current.temperature_2m}°F</p>
        <p><strong>Wind Speed:</strong> ${current.wind_speed_10m} mph</p>
        <p><strong>Condition:</strong> ${weatherDescription}</p>
      `;
    })
    .catch((error) => {
      weatherResult.innerHTML = "Sorry, the weather could not be loaded.";
      console.log(error);
    });
}

//Fetch and show coffee content

function getCoffee() {
  const coffeeResult = document.getElementById("coffeeResult");

  coffeeResult.innerHTML = "Loading coffee pick...";

  fetch("https://api.sampleapis.com/coffee/hot")
    .then((response) => response.json())
    .then((data) => {

      // Find the Matcha Latte item from the API
      const latte = data.find(
        (coffee) => coffee.title.toLowerCase() === "matcha latte"
      );

      // Display the coffee information
      coffeeResult.innerHTML = `
        <h3>${latte.title}</h3>

        <p>
          Matcha lattes are one of my favorite drinks because they feel calm,
          comforting, and creative all at once.
        </p>

        <img src="${latte.image}" alt="${latte.title}" />
      `;
    })
    .catch((error) => {
      coffeeResult.innerHTML =
        "Sorry, the coffee pick could not be loaded.";

      console.log(error);
    });
}