import streamlit as st
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier

st.set_page_config(page_title="Heart Disease EDA & Prediction", page_icon="❤️", layout="wide")

sns.set_theme(style="whitegrid")

COLUMNS = ["age", "sex", "cp", "trestbps", "chol", "fbs", "restecg", "thalach",
           "exang", "oldpeak", "slope", "ca", "thal", "target"]

LABELS = {
    "age": "Age", "sex": "Sex", "cp": "Chest Pain Type", "trestbps": "Resting Blood Pressure",
    "chol": "Cholesterol", "fbs": "Fasting Blood Sugar > 120", "restecg": "Resting ECG Result",
    "thalach": "Max Heart Rate Achieved", "exang": "Exercise Induced Angina",
    "oldpeak": "ST Depression", "slope": "ST Slope", "ca": "Major Vessels Coloured",
    "thal": "Thalassemia", "target": "Diagnosis (0=Normal, 1=Disease)"
}

# ------------------------- Data loading -------------------------

@st.cache_data
def load_default_data(n=303, seed=42):
    """Synthetic fallback dataset with realistic ranges, used only if user hasn't uploaded a file."""
    rng = np.random.default_rng(seed)
    target = rng.integers(0, 2, n)
    age = rng.normal(54, 9, n).clip(29, 77).round().astype(int)
    sex = rng.integers(0, 2, n)
    cp = rng.integers(0, 4, n)
    trestbps = (rng.normal(131, 17, n) + target * 5).clip(94, 200).round().astype(int)
    chol = (rng.normal(246, 51, n) + target * 10).clip(126, 564).round().astype(int)
    fbs = rng.integers(0, 2, n)
    restecg = rng.integers(0, 3, n)
    thalach = (rng.normal(149, 23, n) - target * 15).clip(71, 202).round().astype(int)
    exang = (rng.random(n) < (0.2 + target * 0.3)).astype(int)
    oldpeak = (rng.exponential(1.0, n) + target * 0.5).clip(0, 6.2).round(1)
    slope = rng.integers(0, 3, n)
    ca = rng.integers(0, 5, n)
    thal = rng.integers(0, 4, n)
    df = pd.DataFrame({"age": age, "sex": sex, "cp": cp, "trestbps": trestbps, "chol": chol,
                        "fbs": fbs, "restecg": restecg, "thalach": thalach, "exang": exang,
                        "oldpeak": oldpeak, "slope": slope, "ca": ca, "thal": thal, "target": target})
    return df


def load_uploaded(file):
    raw = pd.read_csv(file)
    # try to align columns: if headers already match, use as-is; otherwise assume same order as COLUMNS
    if set(c.lower() for c in raw.columns) >= set(COLUMNS):
        raw.columns = [c.lower() for c in raw.columns]
        df = raw[COLUMNS].copy()
    else:
        df = raw.copy()
        df.columns = COLUMNS[:len(df.columns)]
    for col in ["age", "trestbps", "chol"]:
        if col in df.columns:
            df[col] = df[col].astype("double")
    return df


# ------------------------- Sidebar: data source -------------------------

st.sidebar.title("❤️ Heart Disease EDA")
st.sidebar.markdown("Upload the UCI-style heart dataset (14 columns: age, sex, cp, trestbps, chol, fbs, "
                     "restecg, thalach, exang, oldpeak, slope, ca, thal, target). "
                     "If no file is uploaded, a synthetic demo dataset is used.")

uploaded_file = st.sidebar.file_uploader("Upload heart.csv", type=["csv"])

if uploaded_file is not None:
    try:
        heart_df = load_uploaded(uploaded_file)
        st.sidebar.success(f"Loaded {heart_df.shape[0]} rows from your file.")
        using_demo = False
    except Exception as e:
        st.sidebar.error(f"Could not parse file ({e}). Using demo data instead.")
        heart_df = load_default_data()
        using_demo = True
else:
    heart_df = load_default_data()
    using_demo = True
    st.sidebar.info("Using synthetic demo data — upload your own CSV for real results.")

heart_df = heart_df.dropna().reset_index(drop=True)

# ------------------------- Tabs -------------------------

tab_overview, tab_univariate, tab_bivariate, tab_correlation, tab_models, tab_predict = st.tabs(
    ["📋 Overview", "📊 Univariate", "🔀 vs Diagnosis", "🔗 Correlation", "🤖 Model Comparison", "🩺 Predict"]
)

# ---- Overview ----
with tab_overview:
    st.header("Dataset Overview")
    if using_demo:
        st.warning("Showing **synthetic demo data**. Upload your real heart.csv in the sidebar for accurate insights.")

    col1, col2, col3 = st.columns(3)
    col1.metric("Rows", heart_df.shape[0])
    col2.metric("Columns", heart_df.shape[1])
    col3.metric("Missing values", int(heart_df.isna().sum().sum()))

    st.subheader("Preview")
    st.dataframe(heart_df.head(20), use_container_width=True)

    st.subheader("Summary statistics")
    st.dataframe(heart_df.describe().T, use_container_width=True)

    c1, c2 = st.columns(2)
    with c1:
        st.subheader("Diagnosis balance")
        fig, ax = plt.subplots(figsize=(4, 3))
        sns.countplot(data=heart_df, x="target", ax=ax, palette="Set2")
        ax.set_xticklabels(["Normal", "Diseased"])
        ax.set_xlabel("")
        st.pyplot(fig)
    with c2:
        st.subheader("Sex distribution")
        fig, ax = plt.subplots(figsize=(4, 3))
        sns.countplot(data=heart_df, x="sex", ax=ax, palette="Set2")
        ax.set_xticklabels(["Female", "Male"])
        ax.set_xlabel("")
        st.pyplot(fig)

# ---- Univariate ----
with tab_univariate:
    st.header("Univariate Exploration")
    numeric_cols = ["age", "trestbps", "chol", "thalach", "oldpeak"]
    col_choice = st.selectbox("Choose a numeric feature", numeric_cols,
                               format_func=lambda c: LABELS.get(c, c))

    c1, c2 = st.columns(2)
    with c1:
        fig, ax = plt.subplots(figsize=(6, 4))
        sns.histplot(data=heart_df, x=col_choice, kde=True, color="plum", ax=ax)
        ax.set_xlabel(LABELS.get(col_choice, col_choice))
        st.pyplot(fig)
    with c2:
        fig, ax = plt.subplots(figsize=(6, 4))
        sns.boxplot(data=heart_df, y=col_choice, ax=ax, color="skyblue")
        ax.set_ylabel(LABELS.get(col_choice, col_choice))
        st.pyplot(fig)

    st.subheader("Stats")
    st.write(heart_df[col_choice].describe())

# ---- Bivariate vs target ----
with tab_bivariate:
    st.header("Feature vs Diagnosis")
    numeric_cols = ["age", "trestbps", "chol", "thalach", "oldpeak"]
    col_choice2 = st.selectbox("Choose a numeric feature", numeric_cols,
                                format_func=lambda c: LABELS.get(c, c), key="biv_col")

    c1, c2 = st.columns(2)
    with c1:
        fig, ax = plt.subplots(figsize=(6, 4))
        sns.boxplot(data=heart_df, y=col_choice2, x="target", ax=ax, palette="Set2")
        ax.set_xticklabels(["Normal", "Diseased"])
        ax.set_xlabel("")
        ax.set_ylabel(LABELS.get(col_choice2, col_choice2))
        st.pyplot(fig)
    with c2:
        fig, ax = plt.subplots(figsize=(6, 4))
        sns.barplot(data=heart_df, y=col_choice2, x="target", errorbar="sd", capsize=0.1, ax=ax, palette="Set2")
        ax.set_xticklabels(["Normal", "Diseased"])
        ax.set_xlabel("")
        ax.set_ylabel(LABELS.get(col_choice2, col_choice2))
        st.pyplot(fig)

    st.subheader("Scatter with trendline")
    x_axis = st.selectbox("X axis", numeric_cols, index=0, key="scatter_x")
    y_axis = st.selectbox("Y axis", numeric_cols, index=1, key="scatter_y")
    if x_axis != y_axis:
        slope, intercept = np.polyfit(heart_df[x_axis], heart_df[y_axis], 1)
        fig, ax = plt.subplots(figsize=(7, 5))
        ax.scatter(heart_df[x_axis], heart_df[y_axis], alpha=0.5, c=heart_df["target"], cmap="coolwarm")
        xs = np.linspace(heart_df[x_axis].min(), heart_df[x_axis].max(), 100)
        ax.plot(xs, slope * xs + intercept, color="black", linewidth=2, label="Trend")
        ax.set_xlabel(LABELS.get(x_axis, x_axis))
        ax.set_ylabel(LABELS.get(y_axis, y_axis))
        ax.legend()
        st.pyplot(fig)
        st.caption(f"Slope: {slope:.3f}, Intercept: {intercept:.3f}")
    else:
        st.info("Pick two different features to compare.")

# ---- Correlation ----
with tab_correlation:
    st.header("Correlation")
    corr_cols = ["age", "trestbps", "chol", "thalach", "oldpeak"]
    fig, ax = plt.subplots(figsize=(6, 5))
    sns.heatmap(heart_df[corr_cols].corr(), annot=True, cmap="coolwarm", center=0, ax=ax)
    st.pyplot(fig)

    st.subheader("Pairplot")
    if st.checkbox("Generate pairplot (may take a moment)"):
        fig2 = sns.pairplot(heart_df[corr_cols + ["target"]], hue="target", palette="Set2")
        st.pyplot(fig2)

# ---- Model comparison ----
with tab_models:
    st.header("Model Comparison")

    test_size = st.slider("Test set size", 0.1, 0.4, 0.2, 0.05)
    random_state = st.number_input("Random state", value=42, step=1)

    X = heart_df.drop("target", axis=1)
    y = heart_df["target"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=test_size, random_state=int(random_state), stratify=y
    )

    scaler = StandardScaler()
    X_train_s = scaler.fit_transform(X_train)
    X_test_s = scaler.transform(X_test)

    models = {
        "Logistic Regression": LogisticRegression(max_iter=1000),
        "Decision Tree": DecisionTreeClassifier(random_state=int(random_state)),
        "Random Forest": RandomForestClassifier(random_state=int(random_state)),
        "Support Vector Machine": SVC(probability=True),
        "K-Nearest Neighbors": KNeighborsClassifier(),
    }

    results = []
    fitted = {}
    for name, model in models.items():
        model.fit(X_train_s, y_train)
        pred = model.predict(X_test_s)
        acc = accuracy_score(y_test, pred)
        results.append([name, acc])
        fitted[name] = model

    results_df = pd.DataFrame(results, columns=["Model", "Accuracy"]).sort_values("Accuracy", ascending=False)

    c1, c2 = st.columns([1, 1.3])
    with c1:
        st.dataframe(results_df.style.format({"Accuracy": "{:.2%}"}), use_container_width=True)
    with c2:
        fig, ax = plt.subplots(figsize=(6, 4))
        sns.barplot(data=results_df, x="Accuracy", y="Model", palette="viridis", ax=ax)
        ax.set_xlim(0, 1)
        st.pyplot(fig)

    st.subheader("Inspect a model")
    model_choice = st.selectbox("Model", list(models.keys()))
    chosen = fitted[model_choice]
    y_pred = chosen.predict(X_test_s)

    c1, c2 = st.columns(2)
    with c1:
        st.write("**Confusion matrix**")
        cm = confusion_matrix(y_test, y_pred)
        fig, ax = plt.subplots(figsize=(4, 3.5))
        sns.heatmap(cm, annot=True, fmt="d", cmap="Blues", ax=ax,
                    xticklabels=["Normal", "Diseased"], yticklabels=["Normal", "Diseased"])
        ax.set_xlabel("Predicted")
        ax.set_ylabel("Actual")
        st.pyplot(fig)
    with c2:
        st.write("**Classification report**")
        report = classification_report(y_test, y_pred, output_dict=True)
        st.dataframe(pd.DataFrame(report).T, use_container_width=True)

    # persist for the prediction tab
    st.session_state["scaler"] = scaler
    st.session_state["models"] = fitted
    st.session_state["feature_cols"] = list(X.columns)

# ---- Prediction ----
with tab_predict:
    st.header("Predict for a New Patient")

    if "models" not in st.session_state:
        st.info("Visit the **Model Comparison** tab first so a model can be trained.")
    else:
        model_name = st.selectbox("Model to use", list(st.session_state["models"].keys()), key="pred_model")

        st.markdown("Enter patient details:")
        c1, c2, c3 = st.columns(3)
        with c1:
            age = st.number_input("Age", 20, 100, 52)
            sex = st.selectbox("Sex", [0, 1], format_func=lambda v: "Female" if v == 0 else "Male")
            cp = st.selectbox("Chest Pain Type (0-3)", [0, 1, 2, 3], index=2)
            trestbps = st.number_input("Resting Blood Pressure", 80, 220, 130)
            fbs = st.selectbox("Fasting Blood Sugar > 120 mg/dl", [0, 1])
        with c2:
            chol = st.number_input("Cholesterol", 100, 600, 250)
            restecg = st.selectbox("Resting ECG (0-2)", [0, 1, 2], index=1)
            thalach = st.number_input("Max Heart Rate Achieved", 60, 220, 170)
            exang = st.selectbox("Exercise Induced Angina", [0, 1])
        with c3:
            oldpeak = st.number_input("ST Depression (oldpeak)", 0.0, 7.0, 1.2, step=0.1)
            slope = st.selectbox("ST Slope (0-2)", [0, 1, 2], index=2)
            ca = st.selectbox("Major Vessels Coloured (0-4)", [0, 1, 2, 3, 4])
            thal = st.selectbox("Thal (0-3)", [0, 1, 2, 3], index=2)

        if st.button("Predict", type="primary"):
            cols = st.session_state["feature_cols"]
            new_patient = pd.DataFrame([[age, sex, cp, trestbps, chol, fbs, restecg,
                                          thalach, exang, oldpeak, slope, ca, thal]], columns=cols)
            new_scaled = st.session_state["scaler"].transform(new_patient)
            model = st.session_state["models"][model_name]
            pred = model.predict(new_scaled)[0]
            proba = model.predict_proba(new_scaled)[0] if hasattr(model, "predict_proba") else None

            if pred == 1:
                st.error("⚠️ Heart Disease Detected")
            else:
                st.success("✅ No Heart Disease Detected")

            if proba is not None:
                st.write(f"Confidence — Normal: {proba[0]:.1%}, Diseased: {proba[1]:.1%}")
                st.progress(float(proba[1]))

st.sidebar.markdown("---")
st.sidebar.caption("Built from the Heart_EDA notebook. For educational purposes only — not medical advice.")
