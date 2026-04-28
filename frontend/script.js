async function fetchWeather() {
    let searchInput = document.getElementById("search").value;
    const weatherDataSection = document.getElementById("weather-data");

    if (searchInput == "") {
        weatherDataSection.innerHTML = `
        <div>
          <h2>No has introducido ninguna ciudad!</h2>
          <p>Prueba de nuevo con el nombre de una <u>ciudad</u>.</p>
        </div>
        `;
        return;
    }

    try {
        const response = await fetch(`http://localhost:3000/api/weather?city=${encodeURIComponent(searchInput)}`);

        if (!response.ok) {
            throw new Error("Error al obtener el clima");
        }

        const data = await response.json();

        weatherDataSection.style.display = "flex";
        weatherDataSection.innerHTML = `
        <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" alt="${data.weather[0].description}" width="100" />
        <div>
            <h2>${data.name}</h2>
            <p><strong>Temperatura:</strong> ${Math.round(data.main.temp - 273.15)}°C</p>
            <p><strong>Descripción del clima:</strong> ${data.weather[0].description}</p>
        </div>
        `;

    } catch (error) {
        weatherDataSection.innerHTML = `
        <div>
          <h2>Ciudad no encontrada: "${searchInput}"</h2>
          <p>Prueba de nuevo con una ciudad válida.</p>
        </div>
        `;
    }

    document.getElementById("search").value = "";
}