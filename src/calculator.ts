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
    if (b === 0) throw new Error('Division by zero');
    return a / b;
  }  

  // Añadimos el método power 
  power(a: number, b: number): number {
    return Math.pow(a, b);
  }

sqrt(a: number): number {
  if (a < 0) throw new Error('Square root of negative number not allowed');
  return Math.sqrt(a);
}



}  // ← esta llave cierra la clase