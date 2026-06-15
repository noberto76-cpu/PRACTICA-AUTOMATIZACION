"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Calculator = void 0;
class Calculator {
    add(a, b) {
        return a + b;
    }
    subtract(a, b) {
        return a - b;
    }
    multiply(a, b) {
        return a * b;
    }
    // De momento la división no está implementada (La haremos con TDD)
    divide(a, b) {
        throw new Error('Not implemented');
    }
}
exports.Calculator = Calculator;
