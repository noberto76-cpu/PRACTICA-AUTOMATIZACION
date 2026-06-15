import { describe, beforeEach, test, expect } from '@jest/globals';
import { Calculator } from '../src/calculator';
describe('Calculator (Q1 - Unit Tests)', () => {
  let calc: Calculator;

  beforeEach(() => {
    calc = new Calculator();
  });

  test('adds 2 + 3 = 5', () => {
    expect(calc.add(2, 3)).toBe(5);
  });

  test('subtracts 5 - 2 = 3', () => {
    expect(calc.subtract(5, 2)).toBe(3);
  });

  test('multiplies 2 * 3 = 6', () => {
    expect(calc.multiply(2, 3)).toBe(6);
  });

  // Test para división que fallará (TDD)
  test('divides 10 / 2 = 5', () => {
    expect(calc.divide(10, 2)).toBe(5);
  });
  test('power 2^3 = 8', () => {
  expect(calc.power(2, 3)).toBe(8);
});
test('square root of 9 is 3', () => {
  expect(calc.sqrt(9)).toBe(3);
});

test('square root of 2 is approximately 1.414', () => {
  expect(calc.sqrt(2)).toBeCloseTo(1.414, 3);
});

});