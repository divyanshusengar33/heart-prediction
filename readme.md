# Heart Disease Prediction using Machine Learning

## Project Overview

This project focuses on predicting the likelihood of heart disease using patient clinical data and machine learning algorithms.

The project follows a complete end-to-end Machine Learning pipeline: data exploration, preprocessing, feature preparation, model training, evaluation, and comparison.

The primary objective is to build a reliable predictive model to assist early detection of heart disease.

## Project Objectives

The main objectives are:

- Analyze patient health data
- Understand relationships between medical attributes and heart disease
- Perform Exploratory Data Analysis (EDA)
- Clean and preprocess the dataset
- Train multiple machine learning models
- Compare model performance and select the best-performing model

## Dataset Information

### Dataset Column Mapping

| Given | Actually |
| ------- | ---------- |
| `age` | Age |
| `sex` | Sex |
| `cp` | Chest Pain Type |
| `trestbps` | Resting Blood Pressure |
| `chol` | Cholesterol Level |
| `fbs` | Fasting Blood Sugar (Diabetes Indicator) |
| `restecg` | Resting ECG Result |
| `thalach` | Maximum Heart Rate Achieved |
| `exang` | Exercise-Induced Angina |
| `oldpeak` | ST Depression |
| `slope` | ST Segment Slope |
| `ca` | Number of Major Vessels Coloured |
| `thal` | Thalassemia (Thal) |
| `target` | Heart Disease Diagnosis |

The **Target** column is the prediction variable:

- **0 → No Heart Disease**
- **1 → Heart Disease**

## Tools & Libraries Used

- Pandas
- NumPy
- Matplotlib
- Seaborn
- Scikit-learn

## Project Workflow

1. Data understanding and cleaning
2. Feature engineering and preprocessing
3. Model training and evaluation
4. Model selection and reporting

## Exploratory Data Insights

Key observations:

- The dataset is reasonably balanced between positive and negative cases.
- Older age groups and certain chest pain types show higher disease prevalence.
- `thalach` and `oldpeak` are informative numerical features.

## Model Training & Evaluation

Models trained typically include Logistic Regression, Decision Trees, Random Forests, SVM, and KNN. Evaluation is performed using accuracy and other relevant metrics.

## Conclusion

This project demonstrates an end-to-end workflow for heart disease prediction using classical machine learning techniques.
"# heart_disease_prediction" 
