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
  ArrowRight,
  TrendingUp,
  Cpu,
  BarChart2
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
        riskLevel: probability >= 70 ? 'High Critical' : probability >= 40 ? 'Moderate Caution' : 'Optimal / Low Risk',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      setIsAnalyzing(false);
    }, 700);
  };

  useEffect(() => {
    handleCalculate();
  }, []);

  const radarData = {
    labels: ['Blood Pressure', 'Cholesterol', 'Max HR Target', 'ST Depression', 'Vessel Occlusion', 'Angina Index'],
    datasets: [
      {
        label: 'Patient Markers',
        data: [
          Math.min(100, (formData.trestbps / 180) * 100),
          Math.min(100, (formData.chol / 350) * 100),
          Math.min(100, (formData.thalach / 200) * 100),
          Math.min(100, (formData.oldpeak / 4) * 100),
          Math.min(100, (formData.ca / 3) * 100),
          Math.min(100, ((3 - formData.cp) / 3) * 100)
        ],
        backgroundColor: predictionResult?.hasDisease ? 'rgba(239, 68, 68, 0.25)' : 'rgba(16, 185, 129, 0.25)',
        borderColor: predictionResult?.hasDisease ? '#ef4444' : '#10b981',
        borderWidth: 2,
        pointBackgroundColor: predictionResult?.hasDisease ? '#ef4444' : '#10b981',
        pointBorderColor: '#fff',
      }
    ]
  };

  const radarOptions = {
    scales: {
      r: {
        angleLines: { color: 'rgba(255, 255, 255, 0.08)' },
        grid: { color: 'rgba(255, 255, 255, 0.08)' },
        pointLabels: { color: '#94a3b8', font: { size: 10, weight: '600' } },
        ticks: { display: false, max: 100 }
      }
    },
    plugins: { legend: { display: false } },
    maintainAspectRatio: false
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-rose-500 selection:text-white">
      
      {/* Top Ambient Glow Effects */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-b from-rose-600/15 via-rose-900/5 to-transparent blur-[120px] pointer-events-none z-0"></div>

      {/* Navigation Header */}
      <header className="relative z-10 border-b border-slate-800/80 bg-[#090d16]/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-rose-500 via-rose-600 to-rose-700 flex items-center justify-center shadow-lg shadow-rose-600/30 border border-rose-400/20">
              <Heart className="w-6 h-6 text-white animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight text-white">PULSE<span className="text-rose-500">AI</span></span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">CLINICAL v2.0</span>
              </div>
              <span className="text-xs text-slate-400 font-medium">Precision Cardiovascular Risk Intelligence</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-medium text-slate-300">
              <Cpu className="w-3.5 h-3.5 text-rose-400" />
              <span>Neural Predictor</span>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              Live Model Ready
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 py-10">
        
        {/* Top Hero Banner */}
        <div className="mb-10 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6 bg-gradient-to-r from-slate-900/90 via-slate-900/50 to-rose-950/20 p-8 rounded-3xl border border-slate-800/80 backdrop-blur-md shadow-2xl relative overflow-hidden">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> AI Diagnostic Assistant
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Cardiovascular Risk <span className="bg-gradient-to-r from-rose-400 via-rose-500 to-amber-400 bg-clip-text text-transparent">Assessment</span>
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">
              Complete the 3-step clinical parameter check to analyze patient biomarkers against predictive cardiovascular indicators.
            </p>
          </div>

          {/* Wizard Progress Pills */}
          <div className="flex items-center gap-2 bg-slate-950/80 p-2 rounded-2xl border border-slate-800/80">
            <button 
              onClick={() => setCurrentStep(1)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                currentStep === 1 ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-black/20 flex items-center justify-center text-[10px]">1</span>
              Vitals
            </button>

            <button 
              onClick={() => setCurrentStep(2)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                currentStep === 2 ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-black/20 flex items-center justify-center text-[10px]">2</span>
              Cardiac
            </button>

            <button 
              onClick={() => setCurrentStep(3)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                currentStep === 3 ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-black/20 flex items-center justify-center text-[10px]">3</span>
              Imaging
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Panel: Interactive Form Steps (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-xl">
              
              {/* STEP 1: Vitals & Demographics */}
              {currentStep === 1 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <User className="w-5 h-5 text-rose-500" /> Step 1: Patient Vitals & Demographics
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">General patient profile and resting blood pressure</p>
                    </div>
                    <span className="text-xs font-bold text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">Step 1 of 3</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">Age (Years)</label>
                      <div className="relative">
                        <input 
                          type="number" 
                          value={formData.age}
                          onChange={(e) => handleChange('age', e.target.value)}
                          min="20" max="100"
                          className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 transition-all"
                        />
                        <span className="absolute right-4 top-3.5 text-xs text-slate-500 font-medium">yrs</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">Biological Sex</label>
                      <select 
                        value={formData.sex}
                        onChange={(e) => handleChange('sex', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 transition-all"
                      >
                        <option value={1}>Male</option>
                        <option value={0}>Female</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">Resting Blood Pressure</label>
                      <div className="relative">
                        <input 
                          type="number" 
                          value={formData.trestbps}
                          onChange={(e) => handleChange('trestbps', e.target.value)}
                          min="80" max="220"
                          className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 transition-all"
                        />
                        <span className="absolute right-4 top-3.5 text-xs text-slate-500 font-medium">mm Hg</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">Serum Cholesterol</label>
                      <div className="relative">
                        <input 
                          type="number" 
                          value={formData.chol}
                          onChange={(e) => handleChange('chol', e.target.value)}
                          min="100" max="600"
                          className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 transition-all"
                        />
                        <span className="absolute right-4 top-3.5 text-xs text-slate-500 font-medium">mg/dl</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      onClick={() => { setCurrentStep(2); handleCalculate(); }}
                      className="bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-bold py-3 px-6 rounded-2xl shadow-lg shadow-rose-600/30 transition-all flex items-center gap-2 text-sm"
                    >
                      <span>Continue to Cardiac Markers</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 2: Cardiac & Blood Metrics */}
              {currentStep === 2 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Activity className="w-5 h-5 text-rose-500" /> Step 2: Cardiac & Exercise Biomarkers
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">Chest pain classification and stress test performance</p>
                    </div>
                    <span className="text-xs font-bold text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">Step 2 of 3</span>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">Chest Pain Classification (CP)</label>
                      <select 
                        value={formData.cp}
                        onChange={(e) => handleChange('cp', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 transition-all"
                      >
                        <option value={0}>0: Typical Angina (High Diagnostic Weight)</option>
                        <option value={1}>1: Atypical Angina</option>
                        <option value={2}>2: Non-Anginal Pain</option>
                        <option value={3}>3: Asymptomatic</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-2">Fasting Blood Sugar &gt; 120 mg/dl</label>
                        <select 
                          value={formData.fbs}
                          onChange={(e) => handleChange('fbs', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 transition-all"
                        >
                          <option value={0}>Normal (&le; 120 mg/dl)</option>
                          <option value={1}>High (&gt; 120 mg/dl)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-2">Max Heart Rate Achieved</label>
                        <input 
                          type="number" 
                          value={formData.thalach}
                          onChange={(e) => handleChange('thalach', e.target.value)}
                          min="60" max="220"
                          className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 transition-all"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-2">Exercise Induced Angina</label>
                        <select 
                          value={formData.exang}
                          onChange={(e) => handleChange('exang', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 transition-all"
                        >
                          <option value={0}>No Angina During Exercise</option>
                          <option value={1}>Yes (Angina Induced)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-300 mb-2">ST Depression (oldpeak)</label>
                        <input 
                          type="number" 
                          step="0.1"
                          value={formData.oldpeak}
                          onChange={(e) => handleChange('oldpeak', e.target.value)}
                          min="0" max="7"
                          className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-3 px-5 rounded-2xl transition-all flex items-center gap-2 text-sm"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back
                    </button>

                    <button
                      onClick={() => { setCurrentStep(3); handleCalculate(); }}
                      className="bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-bold py-3 px-6 rounded-2xl shadow-lg shadow-rose-600/30 transition-all flex items-center gap-2 text-sm"
                    >
                      <span>Continue to Advanced Imaging</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* STEP 3: Advanced Imaging & ECG */}
              {currentStep === 3 && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white flex items-center gap-2">
                        <Zap className="w-5 h-5 text-rose-500" /> Step 3: ECG & Fluoroscopy Diagnostic Details
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">Fluoroscopy vessel counts, ST slope, and Thalassemia status</p>
                    </div>
                    <span className="text-xs font-bold text-rose-400 bg-rose-500/10 px-3 py-1 rounded-full border border-rose-500/20">Step 3 of 3</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">Resting ECG Results</label>
                      <select 
                        value={formData.restecg}
                        onChange={(e) => handleChange('restecg', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 transition-all"
                      >
                        <option value={0}>0: Normal ECG</option>
                        <option value={1}>1: ST-T Wave Abnormality</option>
                        <option value={2}>2: Left Ventricular Hypertrophy</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">ST Peak Slope</label>
                      <select 
                        value={formData.slope}
                        onChange={(e) => handleChange('slope', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 transition-all"
                      >
                        <option value={0}>0: Upsloping</option>
                        <option value={1}>1: Flat (High Diagnostic Risk)</option>
                        <option value={2}>2: Downsloping</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">Major Vessels Colored (Fluoroscopy)</label>
                      <select 
                        value={formData.ca}
                        onChange={(e) => handleChange('ca', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 transition-all"
                      >
                        <option value={0}>0 Vessels Occluded</option>
                        <option value={1}>1 Vessel Occluded</option>
                        <option value={2}>2 Vessels Occluded</option>
                        <option value={3}>3 Vessels Occluded</option>
                        <option value={4}>4 Vessels Occluded</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-2">Thalassemia Test (Thal)</label>
                      <select 
                        value={formData.thal}
                        onChange={(e) => handleChange('thal', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-rose-500 transition-all"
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
                      className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold py-3 px-5 rounded-2xl transition-all flex items-center gap-2 text-sm"
                    >
                      <ChevronLeft className="w-4 h-4" />
                      Back
                    </button>

                    <button
                      onClick={handleCalculate}
                      disabled={isAnalyzing}
                      className="bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 text-white font-bold py-3.5 px-8 rounded-2xl shadow-lg shadow-rose-600/30 transition-all flex items-center gap-2 text-sm"
                    >
                      {isAnalyzing ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>Computing...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          <span>Evaluate Final Risk Score</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>

          {/* Right Panel: Live Prediction & Radar Analytics (5 Columns) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Dynamic Glowing Score Gauge Card */}
            {predictionResult && (
              <div className={`relative bg-slate-900/90 border rounded-3xl p-8 backdrop-blur-xl transition-all duration-500 overflow-hidden ${
                predictionResult.hasDisease ? 'border-rose-500/40 shadow-2xl shadow-rose-900/20' : 'border-emerald-500/40 shadow-2xl shadow-emerald-900/20'
              }`}>
                
                {/* Header tag */}
                <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 mb-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <BarChart2 className="w-4 h-4 text-rose-500" /> Diagnosis Index
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">{predictionResult.timestamp}</span>
                </div>

                <div className="flex flex-col items-center justify-center my-4">
                  {/* Gauge Ring */}
                  <div className="relative w-44 h-44 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle cx="88" cy="88" r="76" stroke="rgba(255,255,255,0.05)" strokeWidth="12" fill="transparent" />
                      <circle 
                        cx="88" cy="88" r="76" 
                        stroke={predictionResult.hasDisease ? '#ef4444' : '#10b981'} 
                        strokeWidth="12" 
                        fill="transparent"
                        strokeDasharray="477.5"
                        strokeDashoffset={477.5 - (477.5 * predictionResult.probability) / 100}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                      <span className="text-5xl font-black text-white tracking-tighter">{predictionResult.probability}<span className="text-2xl text-slate-400">%</span></span>
                      <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 mt-1">Probability</span>
                    </div>
                  </div>

                  {/* Status Banner */}
                  <div className="mt-6">
                    <span className={`inline-flex items-center gap-2 px-5 py-2 rounded-2xl text-xs font-bold border shadow-lg ${
                      predictionResult.hasDisease 
                        ? 'bg-rose-500/15 text-rose-400 border-rose-500/30 shadow-rose-500/10' 
                        : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 shadow-emerald-500/10'
                    }`}>
                      {predictionResult.hasDisease ? <ShieldAlert className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                      {predictionResult.hasDisease ? 'Heart Disease Risk Detected' : 'Optimal / Low Risk Profile'}
                    </span>
                  </div>
                </div>

                {/* Patient Key Markers */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">Key Diagnostic Factors</span>
                  
                  <div className="flex items-center justify-between text-xs py-1">
                    <span className="text-slate-400">Chest Pain Type:</span>
                    <span className="font-semibold text-slate-200">
                      {formData.cp === 0 ? 'Typical Angina (+High)' : formData.cp === 1 ? 'Atypical Angina' : 'Non-Anginal'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs py-1">
                    <span className="text-slate-400">Blood Pressure:</span>
                    <span className={`font-semibold ${formData.trestbps > 135 ? 'text-amber-400' : 'text-emerald-400'}`}>
                      {formData.trestbps} mm Hg
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs py-1">
                    <span className="text-slate-400">ST Depression:</span>
                    <span className={`font-semibold ${formData.oldpeak > 1 ? 'text-rose-400' : 'text-emerald-400'}`}>
                      {formData.oldpeak} mm
                    </span>
                  </div>
                </div>

              </div>
            )}

            {/* Radar Profile Card */}
            <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 backdrop-blur-xl">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Biomarker Radar Analysis</h4>
                <span className="text-[10px] text-slate-500">6 Normalized Axes</span>
              </div>
              <div className="h-64 w-full relative">
                <Radar data={radarData} options={radarOptions} />
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* Modern Footer */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-[#090d16]/80 backdrop-blur-xl py-6 text-center text-xs text-slate-500">
        <p className="max-w-7xl mx-auto px-6">
          PulseAI • Advanced Cardiovascular Risk Intelligence System • Educational & Medical Demo
        </p>
      </footer>

    </div>
  );
}
