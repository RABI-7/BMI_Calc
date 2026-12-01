import React from 'react';
import { BMI_CATEGORIES } from '../utils/bmiCalculator';
import BMIScale from './BMIScale';

export default function BMIResult({ result }) {
  if (!result) {
    return (
      <section className="card result-card result-empty" aria-labelledby="result-heading">
        <div className="empty-state-content">
          <div className="empty-icon" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20V10" />
              <path d="M18 20V4" />
              <path d="M6 20v-4" />
            </svg>
          </div>
          <h2 id="result-heading" className="card-title">
            Your BMI Dashboard
          </h2>
          <p className="empty-description">
            Enter your height and weight, then select <strong>Calculate BMI</strong> to view your
            score, health category, scale position, and healthy weight range.
          </p>

          <div className="reference-grid" aria-label="BMI category reference">
            {BMI_CATEGORIES.map((cat) => (
              <div
                key={cat.id}
                className="reference-pill"
                style={{ '--cat-color': cat.color, '--cat-bg': cat.bgTint }}
              >
                <span className="reference-dot" aria-hidden="true" />
                <span className="reference-label">{cat.label}</span>
                <span className="reference-range">{cat.rangeText}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const { bmi, category, scalePosition, healthyRange, weightDisplay, heightDisplay, age } = result;

  return (
    <section
      className="card result-card result-active"
      aria-labelledby="result-heading"
      aria-live="polite"
      style={{
        '--active-color': category.color,
        '--active-bg': category.bgTint,
        '--active-border': category.borderTint,
      }}
    >
      <div className="result-top-bar">
        <div>
          <span className="result-eyebrow">Calculated Body Mass Index</span>
          <h2 id="result-heading" className="sr-only">
            BMI Result: {bmi.toFixed(1)} ({category.label})
          </h2>
        </div>
        <span className="category-badge">
          <span className="category-badge-dot" aria-hidden="true" />
          {category.label}
        </span>
      </div>

      <div className="result-hero">
        <div className="bmi-score-box">
          <span className="bmi-score-value">{bmi.toFixed(1)}</span>
          <span className="bmi-score-unit">kg/m²</span>
        </div>

        <div className="result-metrics-summary">
          <div className="metric-chip">
            <span className="metric-chip-label">Input</span>
            <span className="metric-chip-val">
              {weightDisplay} · {heightDisplay}
            </span>
          </div>
          <div className="metric-chip">
            <span className="metric-chip-label">Healthy Weight for Height</span>
            <span className="metric-chip-val">
              {healthyRange.min.toFixed(1)} – {healthyRange.max.toFixed(1)} {healthyRange.unitLabel}
            </span>
          </div>
        </div>
      </div>

      <p className="result-explanation">{category.summary}</p>

      {age !== null && age < 20 && (
        <p className="pediatric-note">
          Note: Because you entered an age under 20, clinical assessment for children and teens
          typically uses age- and sex-specific BMI-for-age percentiles rather than adult cutoffs.
        </p>
      )}

      <BMIScale bmi={bmi} category={category} scalePosition={scalePosition} />
    </section>
  );
}
