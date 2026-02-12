 function searchWeather() {
    let city = document.getElementById('cityInput').value;
    
    if (city === "") {
        city = "Taraz";
    }

    const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1";

    fetch(geoUrl)
        .then(response => response.json()) 
        .then(geoData => {
            
            if (!geoData.results) {
                alert("city not found!");
                return;
            }

            let lat = geoData.results[0].latitude;
            let lon = geoData.results[0].longitude;
            let cityName = geoData.results[0].name;
            let country = geoData.results[0].country;

            const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current_weather=true";
            fetch(weatherUrl)
                .then(response => response.json())
                .then(weatherData => {
                    let temperature = weatherData.current_weather.temperature;
                    document.getElementById('temp').innerText = Math.round(temperature);
                    document.getElementById('locationName').innerText = cityName + ", " + country;       
                    let now = new Date();
                    document.getElementById('currentDate').innerText = now.toDateString();
                });
        })  
}
searchWeather();
