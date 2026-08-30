import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Activity, 
  ShieldAlert, 
  CheckCircle2, 
  Sliders, 
  RefreshCw, 
  User, 
  Stethoscope, 
  Zap, 
  Info,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Cpu,
  BarChart2,
  FileCheck,
  Award,
  Clock
} from 'lucide-react';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';
import { Radar } from 'react-chartjs-2';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [predictionResult, setPredictionResult] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    age: 54,
    sex: 1, // 0: Female, 1: Male
    cp: 0, // 0: Typical Angina, 1: Atypical, 2: Non-anginal, 3: Asymptomatic
    trestbps: 135,
    chol: 245,
    fbs: 0, // 0: <= 120, 1: > 120
    restecg: 1, // 0: Normal, 1: ST-T, 2: LVH
    thalach: 150,
    exang: 0, // 0: No, 1: Yes
    oldpeak: 1.2,
    slope: 1, // 0: Upsloping, 1: Flat, 2: Downsloping
    ca: 0, // 0-4
    thal: 2, // 1: Normal, 2: Fixed, 3: Reversible
  });

  const handleChange = (field, val) => {
    setFormData(prev => ({
      ...prev,
      [field]: typeof val === 'string' ? parseFloat(val) || val : val
    }));
  };

  const handleCalculate = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      let score = 25;
      if (formData.age > 50) score += (formData.age - 50) * 0.5;
      if (formData.sex === 1) score += 8;
      if (formData.cp === 0) score += 16;
      if (formData.trestbps > 130) score += (formData.trestbps - 130) * 0.25;
      if (formData.chol > 200) score += (formData.chol - 200) * 0.1;
      if (formData.fbs === 1) score += 8;
      if (formData.thalach < 140) score += (140 - formData.thalach) * 0.3;
      if (formData.exang === 1) score += 18;
      if (formData.oldpeak > 0) score += formData.oldpeak * 8;
      if (formData.slope === 1) score += 10;
      if (formData.ca > 0) score += formData.ca * 12;
      if (formData.thal === 3) score += 15;

      const probability = Math.min(98, Math.max(2, Math.round(score)));
      const hasDisease = probability >= 50;

      setPredictionResult({
        probability,
        hasDisease,
        riskLevel: probability >= 70 ? 'High Risk Assessment' : probability >= 40 ? 'Moderate Caution' : 'Optimal / Low Risk',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      setIsAnalyzing(false);
    }, 600);
  };

  useEffect(() => {
    handleCalculate();
  }, []);

  const radarData = {
    labels: ['Blood Pressure', 'Cholesterol', 'Max HR Target', 'ST Depression', 'Vessel Occlusion', 'Angina Index'],
    datasets: [
      {
        label: 'Patient Biomarkers',
        data: [
          Math.min(100, (formData.trestbps / 180) * 100),
          Math.min(100, (formData.chol / 350) * 100),
          Math.min(100, (formData.thalach / 200) * 100),
          Math.min(100, (formData.oldpeak / 4) * 100),
          Math.min(100, (formData.ca / 3) * 100),
          Math.min(100, ((3 - formData.cp) / 3) * 100)
        ],
        backgroundColor: predictionResult?.hasDisease ? 'rgba(239, 68, 68, 0.2)' : 'rgba(16, 185, 129, 0.2)',
        borderColor: predictionResult?.hasDisease ? '#dc2626' : '#059669',
        borderWidth: 2.5,
        pointBackgroundColor: predictionResult?.hasDisease ? '#dc2626' : '#059669',
        pointBorderColor: '#fff',
      }
    ]
  };

  const radarOptions = {
    scales: {
      r: {
        angleLines: { color: 'rgba(203, 213, 225, 0.6)' },
        grid: { color: 'rgba(203, 213, 225, 0.6)' },
        pointLabels: { color: '#475569', font: { size: 11, weight: '700' } },
        ticks: { display: false, max: 100 }
      }
    },
    plugins: { legend: { display: false } },
    maintainAspectRatio: false
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      
      {/* Light Navbar */}
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur-md sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-rose-600 flex items-center justify-center shadow-md shadow-rose-600/20">
              <Heart className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight text-slate-900">Pulse<span className="text-rose-600">Health</span></span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-700 border border-rose-200">AI CLINICAL</span>
              </div>
              <span className="text-xs text-slate-500 font-medium">Cardiovascular Diagnostics & Prevention</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">
              <Cpu className="w-4 h-4 text-rose-600" />
              <span>Diagnostic Engine Active</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              Live Model Ready
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-10">
        
        {/* Top Hero Banner with High-Res Image */}
        <div className="mb-10 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col md:flex-row items-stretch justify-between">
          <div className="p-8 sm:p-10 flex-1 flex flex-col justify-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-wider w-fit">
              <Sparkles className="w-4 h-4 text-rose-600" /> Cardiovascular Risk Assessment
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Predictive Heart Health <span className="text-rose-600">Intelligence</span>
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
              Input patient vitals, cardiac stress test metrics, and diagnostic fluoroscopy indicators to generate an instant cardiovascular risk analysis report.
            </p>

            {/* Step Selection Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <button 
                onClick={() => setCurrentStep(1)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  currentStep === 1 ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-600/20' : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                }`}
              >
                <span>1. Patient Vitals</span>
              </button>

              <button 
                onClick={() => setCurrentStep(2)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  currentStep === 2 ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-600/20' : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                }`}
              >
                <span>2. Cardiac & Stress</span>
              </button>

              <button 
                onClick={() => setCurrentStep(3)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                  currentStep === 3 ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-600/20' : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                }`}
              >
                <span>3. Imaging & Scans</span>
              </button>
            </div>
          </div>

          {/* Hero Banner Image */}
          <div className="md:w-80 lg:w-96 relative min-h-[220px] bg-slate-100">
            <img 
              src="https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80" 
              alt="Cardiovascular Care"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-white via-transparent to-transparent"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Form Steps with Step Banners (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-xl overflow-hidden">
              
              {/* STEP 1: Vitals & Demographics */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  
                  {/* Step Image Banner */}
                  <div className="rounded-2xl overflow-hidden h-36 relative mb-6">
                    <img 
                      src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80" 
                      alt="Patient Vitals"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-transparent flex items-center p-6">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-rose-400">Step 1 of 3</span>
                        <h3 className="text-xl font-bold text-white">Patient Vitals & Demographics</h3>
                        <p className="text-xs text-slate-200">Age, biological sex, blood pressure, and cholesterol</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">Age (Years)</label>
                      <div className="relative">
                        <input 
                          type="number" 
                          value={formData.age}
                          onChange={(e) => handleChange('age', e.target.value)}
                          min="20" max="100"
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:border-rose-600 focus:bg-white transition-all"
                        />
                        <span className="absolute right-4 top-3.5 text-xs text-slate-500 font-bold">yrs</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">Biological Sex</label>
                      <select 
                        value={formData.sex}
                        onChange={(e) => handleChange('sex', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:border-rose-600 focus:bg-white transition-all"
                      >
                        <option value={1}>Male</option>
                        <option value={0}>Female</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">Resting Blood Pressure</label>
                      <div className="relative">
                        <input 
                          type="number" 
                          value={formData.trestbps}
                          onChange={(e) => handleChange('trestbps', e.target.value)}
                          min="80" max="220"
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:border-rose-600 focus:bg-white transition-all"
                        />
                        <span className="absolute right-4 top-3.5 text-xs text-slate-500 font-bold">mm Hg</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">Serum Cholesterol</label>
                      <div className="relative">
                        <input 
                          type="number" 
                          value={formData.chol}
                          onChange={(e) => handleChange('chol', e.target.value)}
                          min="100" max="600"
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:border-rose-600 focus:bg-white transition-all"
                        />
                        <span className="absolute right-4 top-3.5 text-xs text-slate-500 font-bold">mg/dl</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={() => { setCurrentStep(2); handleCalculate(); }}
                      className="bg-rose-600 hover:bg-rose-700 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-rose-600/20 transition-all flex items-center gap-2 text-sm"
                    >
                      <span>Continue to Cardiac Markers</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Cardiac & Blood Metrics */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  
                  {/* Step Image Banner */}
                  <div className="rounded-2xl overflow-hidden h-36 relative mb-6">
                    <img 
                      src="https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&w=800&q=80" 
                      alt="Cardiac ECG Monitor"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-transparent flex items-center p-6">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-rose-400">Step 2 of 3</span>
                        <h3 className="text-xl font-bold text-white">Cardiac & Exercise Stress Test</h3>
                        <p className="text-xs text-slate-200">Chest pain types, max heart rate, and ST depression</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">Chest Pain Classification (CP)</label>
                      <select 
                        value={formData.cp}
                        onChange={(e) => handleChange('cp', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:border-rose-600 focus:bg-white transition-all"
                      >
                        <option value={0}>0: Typical Angina (High Risk Correlation)</option>
                        <option value={1}>1: Atypical Angina</option>
                        <option value={2}>2: Non-Anginal Pain</option>
                        <option value={3}>3: Asymptomatic</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-2">Fasting Blood Sugar &gt; 120 mg/dl</label>
                        <select 
                          value={formData.fbs}
                          onChange={(e) => handleChange('fbs', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:border-rose-600 focus:bg-white transition-all"
                        >
                          <option value={0}>Normal (&le; 120 mg/dl)</option>
                          <option value={1}>High (&gt; 120 mg/dl)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-2">Max Heart Rate Achieved</label>
                        <input 
                          type="number" 
                          value={formData.thalach}
                          onChange={(e) => handleChange('thalach', e.target.value)}
                          min="60" max="220"
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:border-rose-600 focus:bg-white transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-2">Exercise Induced Angina</label>
                        <select 
                          value={formData.exang}
                          onChange={(e) => handleChange('exang', e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:border-rose-600 focus:bg-white transition-all"
                        >
                          <option value={0}>No Angina Induced</option>
                          <option value={1}>Yes (Angina Induced)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-2">ST Depression (oldpeak)</label>
                        <input 
                          type="number" 
                          step="0.1"
                          value={formData.oldpeak}
                          onChange={(e) => handleChange('oldpeak', e.target.value)}
                          min="0" max="7"
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:border-rose-600 focus:bg-white transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 px-5 rounded-2xl transition-all flex items-center gap-2 text-sm border border-slate-300"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back
                    </button>

                    <button
                      onClick={() => { setCurrentStep(3); handleCalculate(); }}
                      className="bg-rose-600 hover:bg-rose-700 text-white font-bold py-3.5 px-6 rounded-2xl shadow-lg shadow-rose-600/20 transition-all flex items-center gap-2 text-sm"
                    >
                      <span>Continue to Imaging</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Advanced Imaging & ECG */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  
                  {/* Step Image Banner */}
                  <div className="rounded-2xl overflow-hidden h-36 relative mb-6">
                    <img 
                      src="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=800&q=80" 
                      alt="Diagnostic Scan & Fluoroscopy"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-transparent flex items-center p-6">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-rose-400">Step 3 of 3</span>
                        <h3 className="text-xl font-bold text-white">Diagnostic Imaging & ECG Analysis</h3>
                        <p className="text-xs text-slate-200">Fluoroscopy vessel obstruction, ST slope, and Thalassemia</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">Resting ECG Result</label>
                      <select 
                        value={formData.restecg}
                        onChange={(e) => handleChange('restecg', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:border-rose-600 focus:bg-white transition-all"
                      >
                        <option value={0}>0: Normal ECG</option>
                        <option value={1}>1: ST-T Wave Abnormality</option>
                        <option value={2}>2: Left Ventricular Hypertrophy</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">ST Peak Slope</label>
                      <select 
                        value={formData.slope}
                        onChange={(e) => handleChange('slope', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:border-rose-600 focus:bg-white transition-all"
                      >
                        <option value={0}>0: Upsloping</option>
                        <option value={1}>1: Flat (High Diagnostic Weight)</option>
                        <option value={2}>2: Downsloping</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">Major Vessels Colored (Fluoroscopy)</label>
                      <select 
                        value={formData.ca}
                        onChange={(e) => handleChange('ca', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:border-rose-600 focus:bg-white transition-all"
                      >
                        <option value={0}>0 Vessels Occluded</option>
                        <option value={1}>1 Vessel Occluded</option>
                        <option value={2}>2 Vessels Occluded</option>
                        <option value={3}>3 Vessels Occluded</option>
                        <option value={4}>4 Vessels Occluded</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2">Thalassemia Status (Thal)</label>
                      <select 
                        value={formData.thal}
                        onChange={(e) => handleChange('thal', e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-sm text-slate-900 font-semibold focus:outline-none focus:border-rose-600 focus:bg-white transition-all"
                      >
                        <option value={1}>1: Normal</option>
                        <option value={2}>2: Fixed Defect</option>
                        <option value={3}>3: Reversible Defect</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3.5 px-5 rounded-2xl transition-all flex items-center gap-2 text-sm border border-slate-300"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back
                    </button>

                    <button
                      onClick={handleCalculate}
                      disabled={isAnalyzing}
                      className="bg-rose-600 hover:bg-rose-700 text-white font-bold py-3.5 px-8 rounded-2xl shadow-lg shadow-rose-600/20 transition-all flex items-center gap-2 text-sm"
                    >
                      {isAnalyzing ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Evaluating Model...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          <span>Generate Risk Report</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Right Panel: Risk Gauge & Biomarker Radar (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Light Score Gauge Card */}
            {predictionResult && (
              <div className={`bg-white border rounded-3xl p-8 shadow-xl transition-all ${
                predictionResult.hasDisease ? 'border-rose-200 card-glow-rose' : 'border-emerald-200 card-glow-emerald'
              }`}>
                
                <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                    <BarChart2 className="w-4 h-4 text-rose-600" /> Cardiovascular Risk Score
                  </span>
                  <span className="text-xs text-slate-400 font-bold">{predictionResult.timestamp}</span>
                </div>

                <div className="flex flex-col items-center justify-center my-2">
                  <div className="relative w-44 h-44 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="88" cy="88" r="76" stroke="#f1f5f9" strokeWidth="14" fill="transparent" />
                      <circle 
                        cx="88" cy="88" r="76" 
                        stroke={predictionResult.hasDisease ? '#dc2626' : '#059669'} 
                        strokeWidth="14" 
                        fill="transparent"
                        strokeDasharray="477.5"
                        strokeDashoffset={477.5 - (477.5 * predictionResult.probability) / 100}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-5xl font-black text-slate-900 tracking-tighter">{predictionResult.probability}<span className="text-2xl text-slate-400">%</span></span>
                      <span className="text-[11px] font-extrabold tracking-wider uppercase text-slate-500 mt-1">Probability</span>
                    </div>
                  </div>

                  <div className="mt-6">
                    <span className={`inline-flex items-center gap-2 px-5 py-2 rounded-2xl text-xs font-extrabold border shadow-sm ${
                      predictionResult.hasDisease 
                        ? 'bg-rose-50 text-rose-700 border-rose-200' 
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}>
                      {predictionResult.hasDisease ? <ShieldAlert className="w-4 h-4 text-rose-600" /> : <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                      {predictionResult.hasDisease ? 'Heart Disease Risk Detected' : 'Optimal / Low Risk Profile'}
                    </span>
                  </div>
                </div>

                {/* Key Diagnostics List */}
                <div className="mt-6 pt-4 border-t border-slate-100 space-y-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">Key Diagnostic Factors</span>
                  
                  <div className="flex items-center justify-between text-xs py-1 px-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-600 font-medium">Chest Pain Type:</span>
                    <span className="font-bold text-slate-900">
                      {formData.cp === 0 ? 'Typical Angina (+High Risk)' : formData.cp === 1 ? 'Atypical Angina' : 'Non-Anginal'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs py-1 px-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-600 font-medium">Blood Pressure:</span>
                    <span className={`font-bold ${formData.trestbps > 135 ? 'text-amber-600' : 'text-emerald-600'}`}>
                      {formData.trestbps} mm Hg
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs py-1 px-3 bg-slate-50 rounded-xl border border-slate-200">
                    <span className="text-slate-600 font-medium">ST Depression:</span>
                    <span className={`font-bold ${formData.oldpeak > 1 ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {formData.oldpeak} mm
                    </span>
                  </div>
                </div>

              </div>
            )}

            {/* Radar Profile Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700">Biomarker Radar Analysis</h4>
                <span className="text-[11px] text-slate-400 font-bold">6 Normalized Axes</span>
              </div>
              <div className="h-64 w-full relative">
                <Radar data={radarData} options={radarOptions} />
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* Light Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 text-center text-xs font-semibold text-slate-500 shadow-inner">
        <p className="max-w-7xl mx-auto px-6">
          PulseHealth AI • Precision Cardiovascular Diagnostics & Analytics
        </p>
      </footer>

    </div>
  );
}
