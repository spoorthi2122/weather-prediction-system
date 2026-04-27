from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
from model import predict_temp

app = Flask(__name__)
CORS(app)

# Load dataset
data = pd.read_csv("weather_with_city.csv")
data = data.dropna()

@app.route("/")
def home():
    return "Weather API Running ✅"

@app.route("/weather")
def get_weather():
    city = request.args.get("city")

    df = data[data["city"].str.lower() == city.lower()]

    if df.empty:
        return jsonify({"error": "City not found"}), 404

    row = df.sample(1).iloc[0]

    # Get columns
    humidity_col = [col for col in data.columns if "humid" in col.lower()][0]
    temp_col = [col for col in data.columns if "temp" in col.lower()][0]

    humidity = row[humidity_col]
    temp = row[temp_col]

    predicted_temp = predict_temp(humidity)

    # Weather condition
    if temp > 30:
        weather = "Sunny"
    elif temp < 15:
        weather = "Cold"
    elif humidity > 0.7:
        weather = "Rainy"
    else:
        weather = "Cloudy"

    return jsonify({
        "city": city,
        "temperature": round(predicted_temp, 2),
        "humidity": humidity,
        "description": weather
    })

if __name__ == "__main__":
    app.run(debug=True)