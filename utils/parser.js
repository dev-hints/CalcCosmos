import { evaluateBinaryOperation, evaluateUnaryOperation } from './mathFunctions.js';

const PRECEDENCE = {
    '+': 1,
    '-': 1,
    '*': 2,
    '/': 2,
    '^': 3
};

const RIGHT_ASSOC = {
    '^': true
};

const isOperator = (token) => ['+', '-', '*', '/', '^'].includes(token);
const isFunction = (token) => ['sin', 'cos', 'tan', 'log', 'ln', 'sqrt', 'square', 'fact'].includes(token);

// Lexer function to break expression string into tokens
export function tokenize(expr) {
    const tokens = [];
    let numberBuffer = [];
    let letterBuffer = [];

    const flushNumber = () => {
        if (numberBuffer.length > 0) {
            tokens.push(numberBuffer.join(''));
            numberBuffer = [];
        }
    };

    const flushLetters = () => {
        if (letterBuffer.length > 0) {
            tokens.push(letterBuffer.join(''));
            letterBuffer = [];
        }
    };

    expr = expr.replace(/\s+/g, ''); // remove spaces
    
    for (let i = 0; i < expr.length; i++) {
        const char = expr[i];

        if (/[0-9.]/.test(char)) {
            flushLetters();
            numberBuffer.push(char);
        } else if (/[a-zA-Z]/.test(char)) {
            flushNumber();
            letterBuffer.push(char);
        } else {
            flushNumber();
            flushLetters();
            
            // Handle negative numbers vs subtraction operator
            if (char === '-') {
                const prev = tokens[tokens.length - 1];
                if (!prev || prev === '(' || isOperator(prev)) {
                    // It's a unary minus
                    tokens.push('negative');
                    continue;
                }
            }
            
            tokens.push(char);
        }
    }
    
    flushNumber();
    flushLetters();
    
    return tokens;
}

// Convert infix tokens to postfix (RPN)
export function infixToPostfix(tokens) {
    const outputQueue = [];
    const operatorStack = [];

    for (let i = 0; i < tokens.length; i++) {
        const token = tokens[i];

        if (!isNaN(parseFloat(token)) || token === 'π' || token === 'e') {
            outputQueue.push(token);
        } else if (token === 'negative' || token === '!') {
            // Unary operators are functions effectively
            operatorStack.push(token === '!' ? 'fact' : token);
        } else if (isFunction(token)) {
            operatorStack.push(token);
        } else if (isOperator(token)) {
            while (operatorStack.length > 0) {
                const top = operatorStack[operatorStack.length - 1];
                if (top === '(') break;
                
                if (isFunction(top) || 
                    (PRECEDENCE[top] > PRECEDENCE[token]) ||
                    (PRECEDENCE[top] === PRECEDENCE[token] && !RIGHT_ASSOC[token])) {
                    outputQueue.push(operatorStack.pop());
                } else {
                    break;
                }
            }
            operatorStack.push(token);
        } else if (token === '(') {
            operatorStack.push(token);
        } else if (token === ')') {
            while (operatorStack.length > 0 && operatorStack[operatorStack.length - 1] !== '(') {
                outputQueue.push(operatorStack.pop());
            }
            if (operatorStack[operatorStack.length - 1] === '(') {
                operatorStack.pop();
            } else {
                throw new Error("Mismatched parentheses");
            }
        }
    }

    while (operatorStack.length > 0) {
        const top = operatorStack.pop();
        if (top === '(' || top === ')') throw new Error("Mismatched parentheses");
        outputQueue.push(top);
    }

    return outputQueue;
}

// Evaluate Postfix Array
export function evaluatePostfix(postfix, isDegMode) {
    const stack = [];

    for (const token of postfix) {
        if (!isNaN(parseFloat(token))) {
            stack.push(parseFloat(token));
        } else if (token === 'π') {
            stack.push(Math.PI);
        } else if (token === 'e') {
            stack.push(Math.E);
        } else if (isOperator(token)) {
            if (stack.length < 2) throw new Error("Invalid Format");
            const b = stack.pop();
            const a = stack.pop();
            stack.push(evaluateBinaryOperation(token, a, b));
        } else if (isFunction(token) || token === 'negative') {
            if (stack.length < 1) throw new Error("Invalid Format");
            const a = stack.pop();
            stack.push(evaluateUnaryOperation(token, a, isDegMode));
        }
    }

    if (stack.length !== 1) throw new Error("Invalid Format");
    
    // Round to handle JS float precision issues
    const res = stack[0];
    return Math.round(res * 1e10) / 1e10; 
}

// Main evaluate function
export function calculateExpression(expr, isDegMode = true) {
    if (!expr || expr.trim() === '') return 0;
    
    try {
        const tokens = tokenize(expr);
        const postfix = infixToPostfix(tokens);
        const result = evaluatePostfix(postfix, isDegMode);
        if (isNaN(result)) throw new Error("Invalid Operation");
        if (!isFinite(result)) throw new Error("Error");
        return result;
    } catch (e) {
        console.error("Math Error:", e.message);
        throw e;
    }
}
