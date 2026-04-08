async function getWeather() {
  const city = document.getElementById("city").value.trim();

  if (city === "") {
    alert("Enter city name");
    return;
  }

  const apiKey = "1fac8d3df549ebdb62475230beda9f28";
  

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    console.log(data); // 👈 check in console (important)

    if (data.cod != 200) {
      document.getElementById("result").style.display = "block";
      document.getElementById("result").innerHTML = "❌ City not found";
      return;
    }

    const temp = data.main.temp;
    const weather = data.weather[0].description;
    const humidity = data.main.humidity;
    const wind = data.wind.speed;

    document.getElementById("result").style.display = "block";

    document.getElementById("result").innerHTML = `
      <h2>${data.name}</h2>
      <div class="temp">${temp}°C</div>
      <div class="desc">${weather}</div>

      <div class="details">
        <div>💧 ${humidity}%</div>
        <div>🌬️ ${wind} km/h</div>
      </div>
    `;

  } catch (error) {
    console.log(error);
    document.getElementById("result").innerHTML = "⚠️ Error fetching data";
  }
}
