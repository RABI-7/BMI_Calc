import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateBMI,
  getBMICategory,
  getScalePositionPercent,
  UNIT_SYSTEMS,
} from '../src/utils/bmiCalculator.js';

describe('calculateBMI - Metric', () => {
  it('calculates Normal Weight BMI accurately (70 kg, 175 cm -> 22.9)', () => {
    const res = calculateBMI({
      unit: UNIT_SYSTEMS.METRIC,
      weightKg: '70',
      heightCm: '175',
    });
    assert.equal(res.ok, true);
    assert.equal(res.result.bmi, 22.9);
    assert.equal(res.result.category.id, 'normal');
    assert.equal(res.result.healthyRange.unitLabel, 'kg');
    assert.equal(res.result.healthyRange.min, 56.7);
    assert.equal(res.result.healthyRange.max, 76.3);
  });

  it('categorizes Underweight (< 18.5)', () => {
    const res = calculateBMI({
      unit: UNIT_SYSTEMS.METRIC,
      weightKg: '50',
      heightCm: '175',
    });
    assert.equal(res.ok, true);
    assert.equal(res.result.bmi, 16.3);
    assert.equal(res.result.category.id, 'underweight');
  });

  it('categorizes Overweight (25.0 - 29.9)', () => {
    const res = calculateBMI({
      unit: UNIT_SYSTEMS.METRIC,
      weightKg: '85',
      heightCm: '175',
    });
    assert.equal(res.ok, true);
    assert.equal(res.result.bmi, 27.8);
    assert.equal(res.result.category.id, 'overweight');
  });

  it('categorizes Obese (>= 30.0)', () => {
    const res = calculateBMI({
      unit: UNIT_SYSTEMS.METRIC,
      weightKg: '100',
      heightCm: '175',
    });
    assert.equal(res.ok, true);
    assert.equal(res.result.bmi, 32.7);
    assert.equal(res.result.category.id, 'obese');
  });

  it('handles exact boundary values properly', () => {
    assert.equal(getBMICategory(18.4).id, 'underweight');
    assert.equal(getBMICategory(18.5).id, 'normal');
    assert.equal(getBMICategory(24.9).id, 'normal');
    assert.equal(getBMICategory(25.0).id, 'overweight');
    assert.equal(getBMICategory(29.9).id, 'overweight');
    assert.equal(getBMICategory(30.0).id, 'obese');
  });

  it('does not alter BMI based on age or gender', () => {
    const base = calculateBMI({
      unit: UNIT_SYSTEMS.METRIC,
      weightKg: '72',
      heightCm: '170',
    });
    const withDemographics = calculateBMI({
      unit: UNIT_SYSTEMS.METRIC,
      weightKg: '72',
      heightCm: '170',
      age: '45',
      gender: 'female',
    });
    assert.equal(base.result.bmi, withDemographics.result.bmi);
    assert.equal(base.result.category.id, withDemographics.result.category.id);
  });
});

describe('calculateBMI - Imperial', () => {
  it('calculates Imperial BMI accurately (154 lbs, 5 ft 9 in -> 22.7)', () => {
    const res = calculateBMI({
      unit: UNIT_SYSTEMS.IMPERIAL,
      weightLbs: '154',
      heightFeet: '5',
      heightInches: '9',
    });
    assert.equal(res.ok, true);
    assert.equal(res.result.bmi, 22.7);
    assert.equal(res.result.category.id, 'normal');
    assert.equal(res.result.healthyRange.unitLabel, 'lbs');
  });

  it('defaults blank inches to 0 when feet is provided', () => {
    const res = calculateBMI({
      unit: UNIT_SYSTEMS.IMPERIAL,
      weightLbs: '180',
      heightFeet: '6',
      heightInches: '',
    });
    assert.equal(res.ok, true);
    assert.equal(res.result.bmi, 24.4);
    assert.equal(res.result.heightDisplay, '6 ft 0 in');
  });
});

describe('Validation', () => {
  it('rejects empty, zero, negative, and unrealistic metric inputs', () => {
    const empty = calculateBMI({ unit: UNIT_SYSTEMS.METRIC, weightKg: '', heightCm: '' });
    assert.equal(empty.ok, false);
    assert.ok(empty.errors.weightKg);
    assert.ok(empty.errors.heightCm);

    const zero = calculateBMI({ unit: UNIT_SYSTEMS.METRIC, weightKg: '0', heightCm: '0' });
    assert.equal(zero.ok, false);
    assert.ok(zero.errors.weightKg);
    assert.ok(zero.errors.heightCm);

    const negative = calculateBMI({ unit: UNIT_SYSTEMS.METRIC, weightKg: '-50', heightCm: '-170' });
    assert.equal(negative.ok, false);
    assert.ok(negative.errors.weightKg);
    assert.ok(negative.errors.heightCm);

    const unrealistic = calculateBMI({ unit: UNIT_SYSTEMS.METRIC, weightKg: '999', heightCm: '15' });
    assert.equal(unrealistic.ok, false);
    assert.ok(unrealistic.errors.weightKg);
    assert.ok(unrealistic.errors.heightCm);
  });

  it('rejects invalid imperial height & age inputs', () => {
    const badInches = calculateBMI({
      unit: UNIT_SYSTEMS.IMPERIAL,
      weightLbs: '150',
      heightFeet: '5',
      heightInches: '14',
    });
    assert.equal(badInches.ok, false);
    assert.ok(badInches.errors.heightInches);

    const badAge = calculateBMI({
      unit: UNIT_SYSTEMS.METRIC,
      weightKg: '70',
      heightCm: '175',
      age: '-3',
    });
    assert.equal(badAge.ok, false);
    assert.ok(badAge.errors.age);
  });

  it('maps scale position monotonically within 0-100', () => {
    const p1 = getScalePositionPercent(16.0);
    const p2 = getScalePositionPercent(22.0);
    const p3 = getScalePositionPercent(27.5);
    const p4 = getScalePositionPercent(35.0);
    assert.ok(p1 > 0 && p1 < 25);
    assert.ok(p2 > 25 && p2 < 50);
    assert.ok(p3 > 50 && p3 < 75);
    assert.ok(p4 > 75 && p4 < 100);
  });
});
