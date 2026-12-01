import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { default: App } = await vite.ssrLoadModule('/src/App.jsx');
  const { default: BMIForm } = await vite.ssrLoadModule('/src/components/BMIForm.jsx');
  const { default: BMIResult } = await vite.ssrLoadModule('/src/components/BMIResult.jsx');
  const { default: BMIHistory } = await vite.ssrLoadModule('/src/components/BMIHistory.jsx');
  const { calculateBMI, UNIT_SYSTEMS } = await vite.ssrLoadModule('/src/utils/bmiCalculator.js');

  // 1. App initial state render
  const appHtml = renderToStaticMarkup(React.createElement(App));
  assert.match(appHtml, /Your Health, Your Numbers/);
  assert.match(appHtml, /Calculate your BMI and understand your body composition indicators\./);
  assert.match(appHtml, /BMI = Weight \(kg\) \/ Height \(m\)²/);
  assert.match(appHtml, /No calculations recorded yet/);

  // 2. BMIForm Metric with validation errors
  const metricErrorOutcome = calculateBMI({
    unit: UNIT_SYSTEMS.METRIC,
    weightKg: '0',
    heightCm: '-10',
  });
  assert.equal(metricErrorOutcome.ok, false);
  const formErrorHtml = renderToStaticMarkup(
    React.createElement(BMIForm, {
      unit: UNIT_SYSTEMS.METRIC,
      inputs: { weightKg: '0', heightCm: '-10', weightLbs: '', heightFeet: '', heightInches: '', age: '', gender: '' },
      errors: metricErrorOutcome.errors,
      onUnitChange: () => {},
      onInputChange: () => {},
      onSubmit: () => {},
      onReset: () => {},
    })
  );
  assert.match(formErrorHtml, /Weight must be greater than 0\./);
  assert.match(formErrorHtml, /Height must be greater than 0\./);

  // 3. BMIForm Imperial render
  const imperialFormHtml = renderToStaticMarkup(
    React.createElement(BMIForm, {
      unit: UNIT_SYSTEMS.IMPERIAL,
      inputs: { weightKg: '', heightCm: '', weightLbs: '154', heightFeet: '5', heightInches: '9', age: '28', gender: 'female' },
      errors: {},
      onUnitChange: () => {},
      onInputChange: () => {},
      onSubmit: () => {},
      onReset: () => {},
    })
  );
  assert.match(imperialFormHtml, /Height in feet/);
  assert.match(imperialFormHtml, /Height in inches/);

  // 4. BMIResult & BMIScale across all 4 categories
  const cases = [
    { weightKg: '50', heightCm: '175', expectedBmi: '16.3', expectedLabel: 'Underweight' },
    { weightKg: '70', heightCm: '175', expectedBmi: '22.9', expectedLabel: 'Normal Weight' },
    { weightKg: '85', heightCm: '175', expectedBmi: '27.8', expectedLabel: 'Overweight' },
    { weightKg: '100', heightCm: '175', expectedBmi: '32.7', expectedLabel: 'Obese' },
  ];

  for (const testCase of cases) {
    const outcome = calculateBMI({
      unit: UNIT_SYSTEMS.METRIC,
      weightKg: testCase.weightKg,
      heightCm: testCase.heightCm,
    });
    assert.equal(outcome.ok, true);
    const resultHtml = renderToStaticMarkup(
      React.createElement(BMIResult, { result: outcome.result })
    );
    assert.ok(resultHtml.includes(testCase.expectedBmi));
    assert.ok(resultHtml.includes(testCase.expectedLabel));
    assert.match(resultHtml, /BMI Range Scale/);
    assert.match(resultHtml, /Healthy Weight for Height/);
  }

  // 5. BMIHistory with saved entry
  const historyHtml = renderToStaticMarkup(
    React.createElement(BMIHistory, {
      history: [
        {
          id: '1',
          bmi: 22.9,
          categoryLabel: 'Normal Weight',
          categoryColor: '#10b981',
          categoryBg: 'rgba(16, 185, 129, 0.12)',
          weightDisplay: '70 kg',
          heightDisplay: '175 cm',
          healthyRangeText: '56.7–76.3 kg',
          age: 28,
          gender: 'Female',
          calculatedAt: new Date().toISOString(),
        },
      ],
      onClearHistory: () => {},
    })
  );
  assert.match(historyHtml, /22\.9/);
  assert.match(historyHtml, /Normal Weight/);
  assert.match(historyHtml, /Clear History/);

  console.log('All React component render checks passed.');
} finally {
  await vite.close();
}
