# 🏏 IPL First Innings Score Prediction Using Linear Regression

## 📌 Project Overview

This project predicts the final first innings score of an IPL team based on the current match situation using a Machine Learning model.

The model is trained using historical IPL match data and deployed as a web application using Flask. Users can enter match details such as batting team, bowling team, current runs, wickets, and overs to get a predicted final score.

---

## 🎯 Objective

To predict the final first innings score in an IPL match using Linear Regression based on current match statistics.

---

## 🛠️ Technologies Used

### Machine Learning

- Python
- Pandas
- NumPy
- Scikit-Learn
- Linear Regression

### Web Development

- Flask
- HTML
- CSS
- JavaScript
- Bootstrap

---

## 📂 Project Structure

```text
IPL_Score_Predictor/
│
├── app.py
├── ipl_score_model.pkl
├── model_columns.pkl
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── IPL_Score_Prediction.ipynb
```

---

## 📊 Dataset Features

The dataset contains the following features:

| Feature | Description |
|----------|------------|
| bat_team | Batting team |
| bowl_team | Bowling team |
| overs | Overs completed |
| runs | Current score |
| wickets | Wickets fallen |
| runs_last_5 | Runs scored in last 5 overs |
| wickets_last_5 | Wickets lost in last 5 overs |
| total | Final innings score (Target Variable) |

---

## 🤖 Machine Learning Algorithm

### Linear Regression

Linear Regression predicts the relationship between input features and the target variable.

Formula:

```text
y = β₀ + β₁x₁ + β₂x₂ + ... + βₙxₙ
```

Where:

- y = Predicted Score
- β₀ = Intercept
- β₁ ... βₙ = Coefficients
- x₁ ... xₙ = Input Features

---

## 🔄 Project Workflow

```text
IPL Dataset
      ↓
Data Cleaning
      ↓
Feature Selection
      ↓
One-Hot Encoding
      ↓
Train-Test Split
      ↓
Linear Regression Training
      ↓
Model Evaluation
      ↓
Save Model (.pkl)
      ↓
Flask Deployment
      ↓
User Prediction
```

---

## 📈 Model Performance

| Metric | Value |
|----------|----------|
| MAE | 14.37 |
| MSE | 373.38 |
| RMSE | 19.32 |
| R² Score | 0.5543 |
| Approximate Accuracy (R² Based) | 55.43% |

### Interpretation

- The model explains approximately 55.43% of the variance in IPL first innings scores.
- Predictions are off by around 14 runs on average.
- The model performs reasonably well for a beginner-level IPL score prediction project.

---

## 🚀 How to Run the Project

### Step 1: Clone or Download the Project

```bash
git clone <repository-link>
```

or download the ZIP file.

---

### Step 2: Install Required Libraries

```bash
pip install flask pandas numpy scikit-learn
```

---

### Step 3: Run Flask Application

```bash
python app.py
```

---

### Step 4: Open Browser

Visit:

```text
http://127.0.0.1:5000
```

---

## 📝 Sample Input

```text
Batting Team      : Mumbai Indians
Bowling Team      : Chennai Super Kings
Overs             : 15.2
Runs              : 130
Wickets           : 4
Runs Last 5 Overs : 48
Wickets Last 5    : 1
```

---

## 🎯 Sample Output

```text
Predicted IPL First Innings Score: 181 Runs
```

---

## 🌟 Key Features

- IPL score prediction using Machine Learning
- Linear Regression Model
- User-friendly web interface
- Real-time predictions
- Interactive frontend
- Flask backend integration
- Responsive design

---

## 🔮 Future Improvements

The project can be enhanced by:

- Random Forest Regressor
- XGBoost Regressor
- CatBoost Regressor
- Hyperparameter Tuning
- Streamlit Deployment
- Real-Time IPL Data Integration
- Team Logo Integration
- Match Win Probability Prediction

---

## 👩‍💻 Developer

**Akshara Kamboj**

B.Tech Student

Machine Learning & Web Development Enthusiast

---

## 📚 Conclusion

This project demonstrates the complete Machine Learning lifecycle including data preprocessing, feature engineering, model training, evaluation, model deployment, and web application development using Flask. It provides users with a simple and interactive platform to predict IPL first innings scores in real time.