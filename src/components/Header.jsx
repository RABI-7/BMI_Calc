import React from 'react';

export default function Header() {
  return (
    <header className="app-header">
      <div className="header-badge">
        <span className="header-badge-dot" aria-hidden="true" />
        <span>Adult Body Mass Index Screening</span>
      </div>
      <h1 className="header-title">Your Health, Your Numbers</h1>
      <p className="header-subtitle">
        Calculate your BMI and understand your body composition indicators.
      </p>
    </header>
  );
}
