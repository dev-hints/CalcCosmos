/**
 * Math Helper Functions for scientific calculator.
 */

export const DEG_TO_RAD = Math.PI / 180;
export const RAD_TO_DEG = 180 / Math.PI;

export function factorial(n) {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

export function toRadians(degrees, isDegMode) {
    return isDegMode ? degrees * DEG_TO_RAD : degrees;
}

export function safeSin(val, isDegMode) {
    // Math.sin(Math.PI) is not exactly 0 due to floating point.
    let rad = toRadians(val, isDegMode);
    let result = Math.sin(rad);
    if (Math.abs(result) < 1e-10) return 0;
    return result;
}

export function safeCos(val, isDegMode) {
    let rad = toRadians(val, isDegMode);
    let result = Math.cos(rad);
    if (Math.abs(result) < 1e-10) return 0;
    return result;
}

export function safeTan(val, isDegMode) {
    let rad = toRadians(val, isDegMode);
    // tan(90) -> infinity
    let c = Math.cos(rad);
    if (Math.abs(c) < 1e-10) return NaN; // undefined
    let result = Math.tan(rad);
    if (Math.abs(result) < 1e-10) return 0;
    return result;
}

export function evaluateBinaryOperation(op, a, b) {
    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': 
            if (b === 0) throw new Error("Divide by zero");
            return a / b;
        case '^': return Math.pow(a, b);
        default: throw new Error(`Unknown operator: ${op}`);
    }
}

export function evaluateUnaryOperation(op, val, isDegMode) {
    switch (op) {
        case 'sin': return safeSin(val, isDegMode);
        case 'cos': return safeCos(val, isDegMode);
        case 'tan': return safeTan(val, isDegMode);
        case 'log': 
            if (val <= 0) throw new Error("Invalid Input");
            return Math.log10(val);
        case 'ln': 
            if (val <= 0) throw new Error("Invalid Input");
            return Math.log(val);
        case 'sqrt':
            if (val < 0) throw new Error("Invalid Input");
            return Math.sqrt(val);
        case 'square': return val * val;
        case 'fact': 
            if (val < 0 || !Number.isInteger(val)) throw new Error("Invalid Input");
            return factorial(val);
        case 'negative': return -val;
        default: throw new Error(`Unknown function: ${op}`);
    }
}
