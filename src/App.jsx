import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import BMIForm from './components/BMIForm';
import BMIResult from './components/BMIResult';
import BMIHistory from './components/BMIHistory';
import { calculateBMI, UNIT_SYSTEMS, BMI_CATEGORIES } from './utils/bmiCalculator';
import './App.css';

const STORAGE_KEY = 'bmi_calculator_history_v1';
const MAX_HISTORY_ITEMS = 10;

const INITIAL_INPUTS = {
  weightKg: '',
  heightCm: '',
  weightLbs: '',
  heightFeet: '',
  heightInches: '',
  age: '',
  gender: '',
};

export default function App() {
  const [unit, setUnit] = useState(UNIT_SYSTEMS.METRIC);
  const [inputs, setInputs] = useState(INITIAL_INPUTS);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [category, setCategory] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyLoaded, setHistoryLoaded] = useState(false);

  // Load saved calculation history from localStorage on initial mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setHistory(parsed);
        }
      }
    } catch {
      // Ignore malformed storage entries
    } finally {
      setHistoryLoaded(true);
    }
  }, []);

  // Synchronize calculation history changes to localStorage
  useEffect(() => {
    if (!historyLoaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota / privacy mode failures
    }
  }, [history, historyLoaded]);

  const handleUnitChange = (nextUnit) => {
    if (nextUnit === unit) return;
    setUnit(nextUnit);
    setErrors({});
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setInputs((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleCalculate = (event) => {
    event.preventDefault();

    const outcome = calculateBMI({
      unit,
      ...inputs,
    });

    if (!outcome.ok) {
      setErrors(outcome.errors);
      return;
    }

    const nextResult = outcome.result;
    setErrors({});
    setResult(nextResult);
    setCategory(nextResult.category);

    const historyEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      bmi: nextResult.bmi,
      categoryLabel: nextResult.category.label,
      categoryColor: nextResult.category.color,
      categoryBg: nextResult.category.bgTint,
      weightDisplay: nextResult.weightDisplay,
      heightDisplay: nextResult.heightDisplay,
      healthyRangeText: `${nextResult.healthyRange.min.toFixed(1)}–${nextResult.healthyRange.max.toFixed(1)} ${nextResult.healthyRange.unitLabel}`,
      age: nextResult.age,
      gender: nextResult.gender
        ? nextResult.gender.charAt(0).toUpperCase() + nextResult.gender.slice(1)
        : '',
      calculatedAt: nextResult.calculatedAt,
    };

    setHistory((prev) => [historyEntry, ...prev].slice(0, MAX_HISTORY_ITEMS));
  };

  const handleReset = () => {
    setInputs(INITIAL_INPUTS);
    setErrors({});
    setResult(null);
    setCategory(null);
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="app-shell">
      <div className="app-container">
        <Header />

        <main className="dashboard-main">
          <div className="dashboard-grid">
            <BMIForm
              unit={unit}
              inputs={inputs}
              errors={errors}
              onUnitChange={handleUnitChange}
              onInputChange={handleInputChange}
              onSubmit={handleCalculate}
              onReset={handleReset}
            />

            <BMIResult
              result={result ? { ...result, category: category || result.category } : null}
            />
          </div>

          <BMIHistory history={history} onClearHistory={handleClearHistory} />

          <section className="card info-card" aria-labelledby="health-info-heading">
            <div className="info-header">
              <h2 id="health-info-heading" className="card-title">
                Understanding Your BMI &amp; Health Disclaimer
              </h2>
              <span className="formula-pill">BMI = Weight (kg) / Height (m)²</span>
            </div>

            <div className="info-grid">
              <div className="info-block">
                <h3>Screening Tool, Not a Diagnosis</h3>
                <p>
                  Body Mass Index (BMI) is a simple ratio of weight to height squared used as a
                  general population screening indicator. It does not directly measure body fat
                  percentage, muscle mass, bone density, fat distribution, or metabolic health.
                </p>
                <p>
                  Athletes with high muscle mass, older adults, pregnant individuals, and people of
                  different ethnic backgrounds may have health risks that differ from standard BMI
                  cutoffs. Always consult a qualified healthcare professional for a complete health
                  evaluation.
                </p>
              </div>

              <div className="info-block">
                <h3>Standard Adult BMI Categories</h3>
                <ul className="category-table">
                  {BMI_CATEGORIES.map((cat) => (
                    <li key={cat.id} className="category-table-row">
                      <span className="category-table-name">
                        <span
                          className="category-table-dot"
                          style={{ backgroundColor: cat.color }}
                          aria-hidden="true"
                        />
                        {cat.label}
                      </span>
                      <span className="category-table-range">{cat.rangeText}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
