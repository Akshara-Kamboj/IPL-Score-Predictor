from flask import Flask, render_template, request
import pandas as pd
import pickle

app = Flask(__name__)

model = pickle.load(open("ipl_score_model.pkl", "rb"))
model_columns = pickle.load(open("model_columns.pkl", "rb"))


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():

    bat_team = request.form["bat_team"]
    bowl_team = request.form["bowl_team"]

    overs = float(request.form["overs"])
    runs = int(request.form["runs"])
    wickets = int(request.form["wickets"])
    runs_last_5 = int(request.form["runs_last_5"])
    wickets_last_5 = int(request.form["wickets_last_5"])

    data = {
        "overs": overs,
        "runs": runs,
        "wickets": wickets,
        "runs_last_5": runs_last_5,
        "wickets_last_5": wickets_last_5,
    }

    df = pd.DataFrame([data])

    bat_col = f"bat_team_{bat_team}"
    bowl_col = f"bowl_team_{bowl_team}"

    if bat_col in model_columns:
        df[bat_col] = 1

    if bowl_col in model_columns:
        df[bowl_col] = 1

    df = df.reindex(
        columns=model_columns,
        fill_value=0
    )

    prediction = round(model.predict(df)[0])

    return render_template(
    "index.html",
    prediction=prediction
)


import os

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5000))
    )
