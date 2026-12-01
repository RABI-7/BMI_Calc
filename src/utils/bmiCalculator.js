export const UNIT_SYSTEMS = {
  METRIC: 'metric',
  IMPERIAL: 'imperial',
};

export const BMI_CATEGORIES = [
  {
    id: 'underweight',
    label: 'Underweight',
    shortLabel: 'Underweight',
    rangeText: 'Below 18.5',
    min: 0,
    max: 18.5,
    color: '#0ea5e9',
    bgTint: 'rgba(14, 165, 233, 0.12)',
    borderTint: 'rgba(14, 165, 233, 0.35)',
    summary:
      'Your BMI falls below the standard 18.5–24.9 range. Consider reviewing nutrition, energy intake, and underlying factors with a healthcare professional.',
  },
  {
    id: 'normal',
    label: 'Normal Weight',
    shortLabel: 'Normal',
    rangeText: '18.5 – 24.9',
    min: 18.5,
    max: 25.0,
    color: '#10b981',
    bgTint: 'rgba(16, 185, 129, 0.12)',
    borderTint: 'rgba(16, 185, 129, 0.35)',
    summary:
      'Your BMI sits within the standard 18.5–24.9 range associated with lower weight-related health risks for most adults.',
  },
  {
    id: 'overweight',
    label: 'Overweight',
    shortLabel: 'Overweight',
    rangeText: '25.0 – 29.9',
    min: 25.0,
    max: 30.0,
    color: '#f59e0b',
    bgTint: 'rgba(245, 158, 11, 0.12)',
    borderTint: 'rgba(245, 158, 11, 0.35)',
    summary:
      'Your BMI is above the standard range. Keep in mind BMI does not distinguish between muscle mass and body fat.',
  },
  {
    id: 'obese',
    label: 'Obese',
    shortLabel: 'Obese',
    rangeText: '30.0 and above',
    min: 30.0,
    max: Infinity,
    color: '#ef4444',
    bgTint: 'rgba(239, 68, 68, 0.12)',
    borderTint: 'rgba(239, 68, 68, 0.35)',
    summary:
      'Your BMI is in the 30.0+ range, which is linked with elevated cardiometabolic risk. A clinician can interpret this alongside waist, labs, and lifestyle.',
  },
];

const POUNDS_TO_KG = 0.45359237;
const INCH_TO_METERS = 0.0254;

/**
 * Round a numeric value to one decimal place.
 */
export function roundToOneDecimal(value) {
  return Math.round((value + Number.EPSILON) * 10) / 10;
}

/**
 * Map a rounded BMI value to its corresponding category descriptor.
 */
export function getBMICategory(bmi) {
  if (bmi < 18.5) return BMI_CATEGORIES[0];
  if (bmi < 25.0) return BMI_CATEGORIES[1];
  if (bmi < 30.0) return BMI_CATEGORIES[2];
  return BMI_CATEGORIES[3];
}

/**
 * Compute visual scale percentage (0 to 100) across a 4-segment equal-width bar:
 * Segment 1 (0–25%): Underweight [12.0, 18.5)
 * Segment 2 (25–50%): Normal [18.5, 25.0)
 * Segment 3 (50–75%): Overweight [25.0, 30.0)
 * Segment 4 (75–100%): Obese [30.0, 42.0]
 */
export function getScalePositionPercent(bmi) {
  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

  if (bmi < 18.5) {
    const ratio = (clamp(bmi, 12.0, 18.5) - 12.0) / (18.5 - 12.0);
    return clamp(ratio * 25, 2, 24.5);
  }
  if (bmi < 25.0) {
    const ratio = (bmi - 18.5) / (25.0 - 18.5);
    return 25 + ratio * 25;
  }
  if (bmi < 30.0) {
    const ratio = (bmi - 25.0) / (30.0 - 25.0);
    return 50 + ratio * 25;
  }
  const ratio = (clamp(bmi, 30.0, 42.0) - 30.0) / (42.0 - 30.0);
  return clamp(75 + ratio * 25, 75.5, 98);
}

/**
 * Validate form inputs for either Metric or Imperial units.
 * Returns { isValid: boolean, errors: Record<string, string>, normalized: object | null }.
 */
export function validateBMIInputs(inputs) {
  const {
    unit = UNIT_SYSTEMS.METRIC,
    weightKg = '',
    heightCm = '',
    weightLbs = '',
    heightFeet = '',
    heightInches = '',
    age = '',
  } = inputs;

  const errors = {};
  let finalWeightKg = 0;
  let finalHeightMeters = 0;

  if (unit === UNIT_SYSTEMS.METRIC) {
    const rawW = String(weightKg).trim();
    const rawH = String(heightCm).trim();

    if (!rawW) {
      errors.weightKg = 'Please enter your weight in kg.';
    } else {
      const w = Number(rawW);
      if (!Number.isFinite(w)) {
        errors.weightKg = 'Weight must be a valid number.';
      } else if (w <= 0) {
        errors.weightKg = 'Weight must be greater than 0.';
      } else if (w < 2 || w > 500) {
        errors.weightKg = 'Enter a realistic weight between 2 and 500 kg.';
      } else {
        finalWeightKg = w;
      }
    }

    if (!rawH) {
      errors.heightCm = 'Please enter your height in cm.';
    } else {
      const h = Number(rawH);
      if (!Number.isFinite(h)) {
        errors.heightCm = 'Height must be a valid number.';
      } else if (h <= 0) {
        errors.heightCm = 'Height must be greater than 0.';
      } else if (h < 50 || h > 280) {
        errors.heightCm = 'Enter a realistic height between 50 and 280 cm.';
      } else {
        finalHeightMeters = h / 100;
      }
    }
  } else {
    const rawLbs = String(weightLbs).trim();
    const rawFt = String(heightFeet).trim();
    const rawIn = String(heightInches).trim();

    if (!rawLbs) {
      errors.weightLbs = 'Please enter your weight in lbs.';
    } else {
      const w = Number(rawLbs);
      if (!Number.isFinite(w)) {
        errors.weightLbs = 'Weight must be a valid number.';
      } else if (w <= 0) {
        errors.weightLbs = 'Weight must be greater than 0.';
      } else if (w < 5 || w > 1100) {
        errors.weightLbs = 'Enter a realistic weight between 5 and 1,100 lbs.';
      } else {
        finalWeightKg = w * POUNDS_TO_KG;
      }
    }

    let ftValue = null;
    let inValue = 0;

    if (!rawFt) {
      errors.heightFeet = 'Please enter feet.';
    } else {
      const ft = Number(rawFt);
      if (!Number.isFinite(ft) || !Number.isInteger(ft)) {
        errors.heightFeet = 'Feet must be a whole number.';
      } else if (ft < 0) {
        errors.heightFeet = 'Feet cannot be negative.';
      } else if (ft > 9) {
        errors.heightFeet = 'Enter feet between 0 and 9.';
      } else {
        ftValue = ft;
      }
    }

    if (rawIn !== '') {
      const inches = Number(rawIn);
      if (!Number.isFinite(inches)) {
        errors.heightInches = 'Inches must be a valid number.';
      } else if (inches < 0) {
        errors.heightInches = 'Inches cannot be negative.';
      } else if (inches >= 12) {
        errors.heightInches = 'Inches must be less than 12.';
      } else {
        inValue = inches;
      }
    }

    if (!errors.heightFeet && !errors.heightInches && ftValue !== null) {
      const totalInches = ftValue * 12 + inValue;
      if (totalInches <= 0) {
        errors.heightFeet = 'Height must be greater than 0.';
      } else if (totalInches < 20 || totalInches > 110) {
        errors.heightFeet = 'Enter a realistic height between 1 ft 8 in and 9 ft 2 in.';
      } else {
        finalHeightMeters = totalInches * INCH_TO_METERS;
      }
    }
  }

  const rawAge = String(age).trim();
  let parsedAge = null;
  if (rawAge !== '') {
    const a = Number(rawAge);
    if (!Number.isFinite(a) || !Number.isInteger(a)) {
      errors.age = 'Age must be a whole number.';
    } else if (a <= 0 || a > 120) {
      errors.age = 'Enter a valid age between 1 and 120.';
    } else {
      parsedAge = a;
    }
  }

  const isValid = Object.keys(errors).length === 0 && finalWeightKg > 0 && finalHeightMeters > 0;

  return {
    isValid,
    errors,
    normalized: isValid
      ? {
          weightKg: finalWeightKg,
          heightMeters: finalHeightMeters,
          age: parsedAge,
        }
      : null,
  };
}

/**
 * Calculate BMI, category, healthy weight range for entered height, and scale position.
 * Uses standard adult formula BMI = Weight (kg) / Height (m)^2 regardless of age or gender.
 */
export function calculateBMI(inputs) {
  const validation = validateBMIInputs(inputs);
  if (!validation.isValid) {
    return {
      ok: false,
      errors: validation.errors,
      result: null,
    };
  }

  const { weightKg, heightMeters, age } = validation.normalized;
  const rawBmi = weightKg / (heightMeters * heightMeters);
  const bmi = roundToOneDecimal(rawBmi);
  const category = getBMICategory(bmi);
  const scalePosition = getScalePositionPercent(bmi);

  const minHealthyKg = 18.5 * heightMeters * heightMeters;
  const maxHealthyKg = 24.9 * heightMeters * heightMeters;

  const unit = inputs.unit || UNIT_SYSTEMS.METRIC;
  const healthyRange =
    unit === UNIT_SYSTEMS.METRIC
      ? {
          min: roundToOneDecimal(minHealthyKg),
          max: roundToOneDecimal(maxHealthyKg),
          unitLabel: 'kg',
        }
      : {
          min: roundToOneDecimal(minHealthyKg / POUNDS_TO_KG),
          max: roundToOneDecimal(maxHealthyKg / POUNDS_TO_KG),
          unitLabel: 'lbs',
        };

  return {
    ok: true,
    errors: {},
    result: {
      bmi,
      category,
      scalePosition,
      healthyRange,
      unit,
      age,
      gender: inputs.gender || '',
      weightDisplay:
        unit === UNIT_SYSTEMS.METRIC
          ? `${roundToOneDecimal(Number(inputs.weightKg))} kg`
          : `${roundToOneDecimal(Number(inputs.weightLbs))} lbs`,
      heightDisplay:
        unit === UNIT_SYSTEMS.METRIC
          ? `${roundToOneDecimal(Number(inputs.heightCm))} cm`
          : `${Number(inputs.heightFeet)} ft ${inputs.heightInches === '' ? 0 : roundToOneDecimal(Number(inputs.heightInches))} in`,
      calculatedAt: new Date().toISOString(),
    },
  };
}
