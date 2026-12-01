import React from 'react';
import { UNIT_SYSTEMS } from '../utils/bmiCalculator';

export default function BMIForm({
  unit,
  inputs,
  errors,
  onUnitChange,
  onInputChange,
  onSubmit,
  onReset,
}) {
  const isMetric = unit === UNIT_SYSTEMS.METRIC;

  return (
    <section className="card form-card" aria-labelledby="bmi-form-heading">
      <div className="card-header-row">
        <div>
          <h2 id="bmi-form-heading" className="card-title">
            Enter Measurements
          </h2>
          <p className="card-caption">
            Choose Metric or Imperial units and enter your current details.
          </p>
        </div>

        <div className="unit-toggle" role="group" aria-label="Measurement unit system">
          <button
            type="button"
            className={`unit-btn ${isMetric ? 'active' : ''}`}
            aria-pressed={isMetric}
            onClick={() => onUnitChange(UNIT_SYSTEMS.METRIC)}
          >
            Metric
          </button>
          <button
            type="button"
            className={`unit-btn ${!isMetric ? 'active' : ''}`}
            aria-pressed={!isMetric}
            onClick={() => onUnitChange(UNIT_SYSTEMS.IMPERIAL)}
          >
            Imperial
          </button>
        </div>
      </div>

      <form className="bmi-form" onSubmit={onSubmit} noValidate>
        {isMetric ? (
          <div className="input-grid">
            <div className="field">
              <label htmlFor="weight-kg" className="field-label">
                Weight <span className="field-unit">(kg)</span>
              </label>
              <div className={`input-wrap ${errors.weightKg ? 'has-error' : ''}`}>
                <input
                  id="weight-kg"
                  name="weightKg"
                  type="number"
                  inputMode="decimal"
                  step="any"
                  min="0"
                  placeholder="e.g. 70"
                  value={inputs.weightKg}
                  onChange={onInputChange}
                  aria-invalid={Boolean(errors.weightKg)}
                  aria-describedby={errors.weightKg ? 'weight-kg-error' : undefined}
                />
                <span className="input-suffix">kg</span>
              </div>
              {errors.weightKg && (
                <p id="weight-kg-error" className="field-error" role="alert">
                  {errors.weightKg}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="height-cm" className="field-label">
                Height <span className="field-unit">(cm)</span>
              </label>
              <div className={`input-wrap ${errors.heightCm ? 'has-error' : ''}`}>
                <input
                  id="height-cm"
                  name="heightCm"
                  type="number"
                  inputMode="decimal"
                  step="any"
                  min="0"
                  placeholder="e.g. 175"
                  value={inputs.heightCm}
                  onChange={onInputChange}
                  aria-invalid={Boolean(errors.heightCm)}
                  aria-describedby={errors.heightCm ? 'height-cm-error' : undefined}
                />
                <span className="input-suffix">cm</span>
              </div>
              {errors.heightCm && (
                <p id="height-cm-error" className="field-error" role="alert">
                  {errors.heightCm}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="input-grid">
            <div className="field">
              <label htmlFor="weight-lbs" className="field-label">
                Weight <span className="field-unit">(lbs)</span>
              </label>
              <div className={`input-wrap ${errors.weightLbs ? 'has-error' : ''}`}>
                <input
                  id="weight-lbs"
                  name="weightLbs"
                  type="number"
                  inputMode="decimal"
                  step="any"
                  min="0"
                  placeholder="e.g. 154"
                  value={inputs.weightLbs}
                  onChange={onInputChange}
                  aria-invalid={Boolean(errors.weightLbs)}
                  aria-describedby={errors.weightLbs ? 'weight-lbs-error' : undefined}
                />
                <span className="input-suffix">lbs</span>
              </div>
              {errors.weightLbs && (
                <p id="weight-lbs-error" className="field-error" role="alert">
                  {errors.weightLbs}
                </p>
              )}
            </div>

            <div className="field">
              <span className="field-label">
                Height <span className="field-unit">(ft &amp; in)</span>
              </span>
              <div className="imperial-height-row">
                <div className="imperial-sub-field">
                  <div className={`input-wrap ${errors.heightFeet ? 'has-error' : ''}`}>
                    <input
                      id="height-feet"
                      name="heightFeet"
                      type="number"
                      inputMode="numeric"
                      step="1"
                      min="0"
                      placeholder="5"
                      aria-label="Height in feet"
                      value={inputs.heightFeet}
                      onChange={onInputChange}
                      aria-invalid={Boolean(errors.heightFeet)}
                      aria-describedby={errors.heightFeet ? 'height-feet-error' : undefined}
                    />
                    <span className="input-suffix">ft</span>
                  </div>
                </div>

                <div className="imperial-sub-field">
                  <div className={`input-wrap ${errors.heightInches ? 'has-error' : ''}`}>
                    <input
                      id="height-inches"
                      name="heightInches"
                      type="number"
                      inputMode="decimal"
                      step="any"
                      min="0"
                      max="11.9"
                      placeholder="9"
                      aria-label="Height in inches"
                      value={inputs.heightInches}
                      onChange={onInputChange}
                      aria-invalid={Boolean(errors.heightInches)}
                      aria-describedby={errors.heightInches ? 'height-inches-error' : undefined}
                    />
                    <span className="input-suffix">in</span>
                  </div>
                </div>
              </div>
              {errors.heightFeet && (
                <p id="height-feet-error" className="field-error" role="alert">
                  {errors.heightFeet}
                </p>
              )}
              {errors.heightInches && (
                <p id="height-inches-error" className="field-error" role="alert">
                  {errors.heightInches}
                </p>
              )}
            </div>
          </div>
        )}

        <div className="optional-divider">
          <span>Optional Context</span>
        </div>

        <div className="input-grid">
          <div className="field">
            <label htmlFor="age-input" className="field-label">
              Age <span className="field-unit">(optional)</span>
            </label>
            <div className={`input-wrap ${errors.age ? 'has-error' : ''}`}>
              <input
                id="age-input"
                name="age"
                type="number"
                inputMode="numeric"
                step="1"
                min="1"
                max="120"
                placeholder="e.g. 28"
                value={inputs.age}
                onChange={onInputChange}
                aria-invalid={Boolean(errors.age)}
                aria-describedby={errors.age ? 'age-error' : undefined}
              />
              <span className="input-suffix">yrs</span>
            </div>
            {errors.age && (
              <p id="age-error" className="field-error" role="alert">
                {errors.age}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="gender-select" className="field-label">
              Gender <span className="field-unit">(optional)</span>
            </label>
            <div className="input-wrap select-wrap">
              <select
                id="gender-select"
                name="gender"
                value={inputs.gender}
                onChange={onInputChange}
              >
                <option value="">Prefer not to say</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>

        <p className="form-note">
          Standard adult BMI uses weight and height only; age and gender are saved with your
          record for reference.
        </p>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Calculate BMI
          </button>
          <button type="button" className="btn btn-secondary" onClick={onReset}>
            Reset
          </button>
        </div>
      </form>
    </section>
  );
}
