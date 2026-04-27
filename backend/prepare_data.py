import pandas as pd
import random

# Load your dataset
data = pd.read_csv("weather.csv")

# Load city list
cities = pd.read_csv("cities.csv")["city"].tolist()

# Assign random cities
data["city"] = [random.choice(cities) for _ in range(len(data))]

# Save updated dataset
data.to_csv("weather_with_city.csv", index=False)

print("Dataset updated with Indian cities ✅")