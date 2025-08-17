document.addEventListener("DOMContentLoaded", () => {
  const apiKey = "330f61bc96418f62f4b51be170555f5c";
  
  const cityInput = document.getElementById("cityName");
  const searchIcon = document.querySelector(".srch-icon");
  
  const locationDate = document.querySelector(".location-date p");
  const tempEl = document.querySelector(".temperature");
  const conditionEl = document.querySelector(".condition");
  const windEl = document.querySelector(".extra-details span:nth-child(1)");
  const humidityEl = document.querySelector(".extra-details span:nth-child(2)");
  const weatherIcon = document.querySelector(".weather-icon img");
  
  const hourlyContainer = document.querySelector(".hourly");
  const weeklyContainer = document.querySelector(".weekly");
  
  searchIcon.addEventListener("click", () => {
    const city = cityInput.value.trim();
    if (city === "") return;
    
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
      .then(res => {
        if (!res.ok) throw new Error("City not found");
        return res.json();
      })
      .then(data => {
        const { name, sys, weather, main, wind, coord } = data;
        
        const currentDate = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
        locationDate.textContent = `${name}, ${sys.country} (${currentDate})`;
        
        tempEl.textContent = `${Math.round(main.temp)}°C`;
        conditionEl.textContent = weather[0].description;
        windEl.textContent = `🌬 Wind: ${wind.speed} km/h`;
        humidityEl.textContent = `💧 Humidity: ${main.humidity}%`;
        weatherIcon.src = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
        
        return fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${coord.lat}&lon=${coord.lon}&appid=${apiKey}&units=metric`);
      })
      .then(res => res.json())
      .then(forecastData => {
document.querySelector(".weather-details").style.display = "block"
document.querySelector(".front-details").style.display = "none"
document.querySelector(".invalid-details").style.display = "none"
        
        
        hourlyContainer.innerHTML = "";
        for (let i = 0; i < 6; i++) {
          const fc = forecastData.list[i];
          const time = fc.dt_txt.split(" ")[1].substring(0, 5);
          hourlyContainer.innerHTML += `
                        <div class="hour">
                            <h2 class="time">${time}</h2>
                            <p class="temp">${Math.round(fc.main.temp)}°</p>
                        </div>
                    `;
        }
        
        weeklyContainer.innerHTML = "";
        const dailyMap = {};
        forecastData.list.forEach(fc => {
          const date = fc.dt_txt.split(" ")[0];
          const time = fc.dt_txt.split(" ")[1];
          if (time === "12:00:00" && !dailyMap[date]) {
            dailyMap[date] = fc;
          }
        });
        
        Object.values(dailyMap).slice(0, 6).forEach(fc => {
          const day = new Date(fc.dt_txt).toLocaleDateString("en-US", { weekday: "short" });
          weeklyContainer.innerHTML += `
                        <div class="week-day">
                            <span>${day}</span>
                            <img src="https://openweathermap.org/img/wn/${fc.weather[0].icon}.png" alt="">
                          <p> ${Math.round(fc.main.temp)}°</p>
                        </div>
                    `;
        });
      })
      .catch(err => {
        console.error(err);
document.querySelector(".invalid-details").style.display = "flex"
document.querySelector(".weather-details").style.display = "none"
document.querySelector(".front-details").style.display = "none"

      });
    
    cityInput.value = "";
  });
});