import pandas as pd
from sklearn.linear_model import LinearRegression

# Load dataset
data = pd.read_csv("weather_with_city.csv")
data = data.dropna()

# Detect columns
humidity_col = [col for col in data.columns if "humid" in col.lower()][0]
temp_col = [col for col in data.columns if "temp" in col.lower()][0]

# Train model
X = data[[humidity_col]]
y = data[temp_col]

model = LinearRegression()
model.fit(X, y)

def predict_temp(humidity):
    input_df = pd.DataFrame([[humidity]], columns=[humidity_col])
    return model.predict(input_df)[0]