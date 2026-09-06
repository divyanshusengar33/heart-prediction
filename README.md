# 🫀 PulseHealth AI - Cardiovascular Risk Intelligence Dashboard

[![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.1-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Chart.js](https://img.shields.io/badge/Chart.js-4.4-FF6384?logo=chartdotjs&logoColor=white)](https://www.chartjs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A modern, high-precision cardiovascular risk assessment web application built with **React JS, Vite, Tailwind CSS, and Chart.js**. The application analyzes 13 core clinical indicators (from the UCI Heart Disease dataset) to generate interactive diagnosis risk scores, biomarker radar profiles, and diagnostic factor highlights.

---

## ✨ Features

* **🩺 3-Step Guided Diagnostic Wizard**:
  * **Step 1 (Vitals & Demographics)**: Age, Biological Sex, Resting Blood Pressure, Serum Cholesterol.
  * **Step 2 (Cardiac & Stress Test)**: Chest Pain Classification (CP), Fasting Blood Sugar, Max Heart Rate (Thalach), Exercise-Induced Angina, ST Depression (*oldpeak*).
  * **Step 3 (Diagnostic Imaging & ECG)**: Resting ECG, Peak ST Slope, Fluoroscopy Major Vessels Occluded, Thalassemia Test Status.
* **📊 Radial Risk Score Index**: Dynamic circular progress meter providing immediate risk probability % with risk classification (*Optimal / Low Risk*, *Moderate Caution*, *High Risk Assessment*).
* **🕸️ Biomarker Radar Chart**: 6-axis normalized radar visualization comparing patient clinical values against target references.
* **🎨 Modern Light-Theme Medical Interface**: Clean, accessible clinical design featuring medical imagery, responsive layouts, and smooth animations.
* **⚡ Ultra-Fast Performance**: Built on Vite 5 with hot module replacement (HMR) and optimized build bundles.

---

## 🛠️ Tech Stack

* **Frontend Framework**: React 18
* **Build Tool**: Vite 5
* **Styling**: Tailwind CSS
* **Icons**: Lucide React
* **Data Visualization**: Chart.js & React-Chartjs-2

---

## 📋 Clinical Indicators Modeled

| Parameter | Feature Name | Description / Range |
| :--- | :--- | :--- |
| **Age** | `age` | Patient age in years (20–100) |
| **Sex** | `sex` | Biological sex (0 = Female, 1 = Male) |
| **Chest Pain** | `cp` | 0: Typical Angina, 1: Atypical Angina, 2: Non-Anginal, 3: Asymptomatic |
| **Resting BP** | `trestbps` | Resting blood pressure in $mm\,Hg$ on admission (80–220) |
| **Cholesterol** | `chol` | Serum cholesterol in $mg/dl$ (100–600) |
| **Fasting Blood Sugar**| `fbs` | Fasting blood sugar $> 120\,mg/dl$ (0 = Normal, 1 = High) |
| **Resting ECG** | `restecg` | 0: Normal, 1: ST-T Wave Abnormality, 2: Left Ventricular Hypertrophy |
| **Max HR** | `thalach` | Maximum heart rate achieved during stress test (60–220 bpm) |
| **Exercise Angina** | `exang` | Exercise-induced angina (0 = No, 1 = Yes) |
| **ST Depression** | `oldpeak` | ST depression induced by exercise relative to rest (0.0–7.0 mm) |
| **ST Slope** | `slope` | Slope of peak exercise ST segment (0: Upsloping, 1: Flat, 2: Downsloping) |
| **Major Vessels** | `ca` | Number of major vessels (0–4) colored by fluoroscopy |
| **Thalassemia** | `thal` | Thalassemia test result (1: Normal, 2: Fixed Defect, 3: Reversible Defect) |

---

## 🚀 Getting Started

### Prerequisites
Make sure you have **Node.js** (v18 or higher) installed on your system.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/ashish-dev-hub/heart-disease-react-ui.git
   cd heart-disease-react-ui
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`.

---

## 📦 Project Structure

```text
heart-disease-react-ui/
├── public/              # Static assets & favicon
├── src/
│   ├── App.jsx          # Main Clinical Dashboard Component & Step Wizard
│   ├── index.css        # Tailwind CSS imports & custom styles
│   └── main.jsx         # React DOM Entrypoint
├── index.html           # HTML template
├── package.json         # Project dependencies & scripts
├── tailwind.config.js   # Tailwind CSS configuration
├── vite.config.js       # Vite configuration
└── README.md            # Project documentation
```

---

## 🌐 Deploy to Vercel

1. Push your repository to GitHub.
2. Log into [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Import `heart-disease-react-ui` from your GitHub account.
4. Click **Deploy**. Vercel will automatically build and publish your application.

---

## 👤 Author

* **Ashish Kumar Nishad** - [@ashish-dev-hub](https://github.com/ashish-dev-hub)

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).



