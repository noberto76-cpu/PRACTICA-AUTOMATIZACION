import { describe, beforeEach, test, expect } from '@jest/globals';
import { Calculator } from '../src/calculator.js';
describe('Calculator (Q1 - Unit Tests)', () => {
    let calc;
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
});
//# sourceMappingURL=calculator.test.js.map