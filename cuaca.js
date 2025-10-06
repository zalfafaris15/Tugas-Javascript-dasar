// Simulasi data cuaca
const weatherData = {
    "Jakarta": { temperature: 30, condition: "Cerah" },
    "Bandung": { temperature: 25, condition: "Hujan Ringan" },
    "Surabaya": { temperature: 33, condition: "Panas Terik" },
    "Samarinda": { temperature: 28, condition: "Mendung" }
};

document.getElementById("check-weather").addEventListener("click", function() {
    const cityInput = document.getElementById("city-input").value;
    const city = cityInput.charAt(0).toUpperCase() + cityInput.slice(1).toLowerCase();
    const resultDiv = document.getElementById("result");

    if (weatherData[city]) {
        const data = weatherData[city];
        
        // Tampilkan di console
        console.log(`Cuaca di ${city}:`);
        console.log(`Suhu: ${data.temperature}°C`);
        console.log(`Kondisi: ${data.condition}`);

        // Tampilkan di UI
        resultDiv.className = "result show";
        resultDiv.innerHTML = `
            <h3>Cuaca di ${city}</h3>
            <div class="weather-info">
                <div class="weather-item">
                    <span class="weather-label">Suhu:</span>
                    <span class="weather-value">${data.temperature}°C</span>
                </div>
                <div class="weather-item">
                    <span class="weather-label">Kondisi:</span>
                    <span class="weather-value">${data.condition}</span>
                </div>
            </div>
        `;
    } else {
        // Tampilkan error di console
        console.log(`Data cuaca untuk kota "${city}" tidak ditemukan.`);

        // Tampilkan error di UI
        resultDiv.className = "result show error";
        resultDiv.innerHTML = `
            <p class="error-text">Data cuaca untuk kota "${city}" tidak ditemukan.</p>
            <p style="margin-top: 10px; color: #666; font-size: 14px;">Silakan pilih kota yang tersedia.</p>
        `;
    }
});

// Enter key submit
document.getElementById("city-input").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        document.getElementById("check-weather").click();
    }
});
