export class Calculator {
  add(a: number, b: number): number {
    return a + b;
  }

  subtract(a: number, b: number): number {
    return a - b;
  }

  multiply(a: number, b: number): number {
    return a * b;
  }

  // De momento la división no está implementada (La haremos con TDD)
  divide(a: number, b: number): number {
    throw new Error('Not implemented');
  }
}