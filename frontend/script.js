let myChart = null;
let historyData = [];

// 🌦 Fetch weather
async function getWeather(cityFromHistory = null) {
    try {
        const city = cityFromHistory || document.getElementById("city").value.trim();
        if (!city) return alert("Enter city");

        const chartType = document.getElementById("chartType").value;
        const days = parseInt(document.getElementById("days").value);
        const compareMode = document.getElementById("compareMode").checked;

        const res = await fetch(`http://127.0.0.1:5000/weather?city=${city}`);
        const data = await res.json();

        if (data.error) return alert("City not found");

        // 🎨 Background
        document.body.className = "";
        document.body.classList.add(
            data.description === "Sunny" ? "sunny" :
            data.description === "Rainy" ? "rainy" :
            data.description === "Cold" ? "cold" : "cloudy"
        );

        // 📊 Result
        document.getElementById("result").innerHTML = `
            <h3>${data.city}</h3>
            🌡 Temp: ${data.temperature} °C<br>
            💧 Humidity: ${data.humidity}<br>
            ☁ Weather: ${data.description}
        `;

        // 📜 Save history
        if (!historyData.some(h => h.city === data.city)) {
            historyData.push(data);
            const li = document.createElement("li");
            li.textContent = data.city;
            li.onclick = () => getWeather(data.city);
            document.getElementById("history").appendChild(li);
        }

        // 🔥 Destroy old chart
        if (myChart) myChart.destroy();
        const ctx = document.getElementById("chart").getContext("2d");

        let labels = [];
        let datasets = [];

        // 📊 COMPARE MODE
        if (compareMode) {
            labels = historyData.map(h => h.city);

            datasets = [
                {
                    label: "Temperature (°C)",
                    data: historyData.map(h => h.temperature),
                    borderColor: "orange",
                    backgroundColor: "rgba(255,165,0,0.5)",
                    fill: false,
                    tension: 0.3
                },
                {
                    label: "Humidity (%)",
                    data: historyData.map(h => h.humidity * 100),
                    borderColor: "blue",
                    backgroundColor: "rgba(0,0,255,0.5)",
                    fill: false,
                    tension: 0.3
                }
            ];
        }

        // 📈 TREND + ML MODE
        else {
            if (data.prediction) {
                // 🔥 REAL ML prediction from backend
                labels = ["Today", "Day+1", "Day+2", "Day+3"];

                datasets = [
                    {
                        label: "Temperature Prediction",
                        data: [data.temperature, ...data.prediction],
                        borderColor: "orange",
                        backgroundColor: "rgba(255,165,0,0.5)",
                        fill: false,
                        tension: 0.4
                    }
                ];
            } else {
                // 🔄 fallback trend (if ML not available)
                const trend = Array.from({ length: days }, (_, i) =>
                    data.temperature + (Math.random() * 4 - 2)
                );

                labels = Array.from({ length: days }, (_, i) => `Day ${i + 1}`);

                datasets = [
                    {
                        label: "Temperature Trend",
                        data: trend,
                        borderColor: "orange",
                        fill: false
                    }
                ];
            }
        }

        // 📊 Create chart
        myChart = new Chart(ctx, {
            type: chartType,
            data: { labels, datasets },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: { duration: 800 },
                scales: (chartType === "bar" || chartType === "line") ? {
                    y: { beginAtZero: true }
                } : {}
            }
        });

    } catch (error) {
        alert("⚠️ Server error");
        console.error(error);
    }
}

// 📥 Download Chart
function downloadChart() {
    const a = document.createElement("a");
    a.href = document.getElementById("chart").toDataURL();
    a.download = "chart.png";
    a.click();
}

// 📄 Download CSV
function downloadCSV() {
    if (historyData.length === 0) return alert("No data");

    let csv = "City,Temp,Humidity\n";
    historyData.forEach(d => {
        csv += `${d.city},${d.temperature},${d.humidity}\n`;
    });

    const blob = new Blob([csv]);
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "data.csv";
    a.click();
}

// 🌙 Dark Mode
function toggleMode() {
    document.body.classList.toggle("dark");
}