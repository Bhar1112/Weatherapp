
async function getWeather() {
    const city = document.getElementById("city").value;
    const result = document.getElementById("result");

    if(city === ""){
        result.innerHTML = "❗ Please enter a city name";
        return;
    }

    const apiKey = "14fce47dffeddcd196aef8fd35c249a8";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{
        const response = await fetch(url);
        const data = await response.json();

        if(data.cod !== 200){
            result.innerHTML = "❌ City not found";
            return;
        }

        result.innerHTML = `
            <h3>${data.name}, ${data.sys.country}</h3>
            <div class="temp">${data.main.temp}°C</div>
            <div class="info">Feels Like: ${data.main.feels_like}°C</div>
            <div class="info">Humidity: ${data.main.humidity}%</div>
            <div class="info">Weather: ${data.weather[0].main}</div>
        `;
    }
    catch(error){
        result.innerHTML = "⚠ Error fetching data";
    }
}