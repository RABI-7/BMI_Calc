# BMI Calculator — Your Health, Your Numbers

A modern, responsive Body Mass Index (BMI) Calculator web application built with React Hooks, Vite, HTML5, and CSS3. It supports both **Metric** (`kg`, `cm`) and **Imperial** (`lbs`, `ft`/`in`) measurements, validates inputs, classifies results with a visual BMI scale, displays a healthy weight range for the entered height, and persists recent calculations in `localStorage`.

## Features

- **Metric & Imperial Unit Switching**: Calculate BMI using kilograms/centimeters or pounds/feet & inches.
- **Optional Demographic Context**: Optional Age and Gender inputs stored in calculation history without altering the standard adult BMI formula.
- **Strict Input Validation**: Prevents empty, zero, negative, non-numeric, and unrealistic inputs with clear inline error messages.
- **Visual BMI Dashboard**:
  - Rounded BMI score (`1` decimal place)
  - Color-coded health category badge (`Underweight`, `Normal Weight`, `Overweight`, `Obese`)
  - Healthy weight range calculated specifically for the entered height
  - Interactive-style horizontal 4-segment BMI range scale highlighting your exact position
- **Calculation History (`localStorage`)**: Saves recent calculations locally across browser sessions with a one-click **Clear History** button.
- **Reset Control**: Clears all entered values and resets the active result dashboard.
- **Responsive Design**: Adapts cleanly across desktop, tablet, and mobile viewports.
- **Health Disclaimer**: Clearly explains that BMI is a general screening indicator and not a medical diagnosis.

## Technologies Used

- **React 19** (Functional Components, `useState`, `useEffect`)
- **Vite**
- **JavaScript (ES6+)**
- **HTML5 & CSS3**

## BMI Formula

Standard adult BMI is computed manually without external libraries:

- **Metric**:
  $$\text{BMI} = \frac{\text{Weight (kg)}}{\left(\text{Height (m)}\right)^2}$$
  where $\text{Height (m)} = \frac{\text{Height (cm)}}{100}$.

- **Imperial**:
  Pounds and total inches ($\text{feet} \times 12 + \text{inches}$) are converted using exact SI factors ($1\text{ lb} = 0.45359237\text{ kg}$, $1\text{ in} = 0.0254\text{ m}$) before applying the standard formula.

### Standard Adult BMI Categories

| Category | BMI Range |
| --- | --- |
| Underweight | Below 18.5 |
| Normal Weight | 18.5 – 24.9 |
| Overweight | 25.0 – 29.9 |
| Obese | 30.0 and above |

## Project Structure

```text
src/
  components/
    Header.jsx
    BMIForm.jsx
    BMIResult.jsx
    BMIScale.jsx
    BMIHistory.jsx
  utils/
    bmiCalculator.js
  App.jsx
  App.css
  main.jsx
tests/
  bmiCalculator.test.js
  renderCheck.mjs
```

## Installation & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   Open the local URL shown in your terminal (typically `http://localhost:5173`).

3. Run unit tests and component render checks:
   ```bash
   npm test
   node tests/renderCheck.mjs
   ```

4. Build for production:
   ```bash
   npm run build
   ```
   Preview the production bundle locally:
   ```bash
   npm run preview
   ```
