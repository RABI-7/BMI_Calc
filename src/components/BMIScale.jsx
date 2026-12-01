import React from 'react';
import { BMI_CATEGORIES } from '../utils/bmiCalculator';

export default function BMIScale({ bmi, category, scalePosition }) {
  return (
    <div className="bmi-scale" aria-label="Visual BMI category scale">
      <div className="scale-header">
        <span className="scale-title">BMI Range Scale</span>
        <span className="scale-marker-readout" style={{ color: category.color }}>
          Your position: {bmi.toFixed(1)}
        </span>
      </div>

      <div className="scale-track-wrapper">
        <div
          className="scale-pin"
          style={{
            left: `${scalePosition}%`,
            '--pin-color': category.color,
          }}
        >
          <span className="scale-pin-badge">{bmi.toFixed(1)}</span>
          <span className="scale-pin-stem" aria-hidden="true" />
        </div>

        <div className="scale-bar" role="img" aria-label={`BMI ${bmi.toFixed(1)} in ${category.label} range`}>
          {BMI_CATEGORIES.map((seg) => {
            const isActive = seg.id === category.id;
            return (
              <div
                key={seg.id}
                className={`scale-segment ${isActive ? 'is-active' : ''}`}
                style={{ '--seg-color': seg.color }}
              />
            );
          })}
        </div>

        <div className="scale-ticks" aria-hidden="true">
          <span className="scale-tick" style={{ left: '25%' }}>
            18.5
          </span>
          <span className="scale-tick" style={{ left: '50%' }}>
            25.0
          </span>
          <span className="scale-tick" style={{ left: '75%' }}>
            30.0
          </span>
        </div>
      </div>

      <div className="scale-legend">
        {BMI_CATEGORIES.map((item) => {
          const isActive = item.id === category.id;
          return (
            <div
              key={item.id}
              className={`scale-legend-item ${isActive ? 'is-active' : ''}`}
              style={{ '--item-color': item.color }}
            >
              <span className="legend-dot" aria-hidden="true" />
              <div className="legend-text">
                <span className="legend-name">{item.shortLabel}</span>
                <span className="legend-range">{item.rangeText}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
