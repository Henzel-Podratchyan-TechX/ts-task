// Step 1: Create a math.ts module with some basic math functions (e.g., add, subtract).

function add(a: number, b: number): number {
    return a + b;
}

function subtract(a: number, b: number): number {
    return a - b;
}

function multiply(a: number, b: number): number {
    return a * b;
}

function divide(a: number, b: number): number {
    return a / b;
}

function square(a: number): number {
    return a * a;
}

function power(a: number, b: number): number {
    return a ** b;
}

function root(a: number, b: number): number {
    return a ** (1 / b);
}

export { add, subtract, multiply, divide, square, power, root };