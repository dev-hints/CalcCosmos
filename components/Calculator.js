import { calculateExpression } from '../utils/parser.js';

export class Calculator {
    constructor() {
        this.expression = '';
        this.isDegMode = true;
        this.memory = 0;
        this.history = [];
        this.newInputReset = false; // Indicates if next number typing should clear the display

        // DOM Elements
        this.mainDisplay = document.getElementById('main-display');
        this.historyDisplay = document.getElementById('history-display');
        this.errorIndicator = document.getElementById('error-indicator');
        this.memIndicator = document.getElementById('mem-indicator');
        this.modeIndicatorDeg = document.getElementById('mode-indicator');
        this.modeIndicatorRad = document.getElementById('rad-indicator');
        this.modeToggle = document.getElementById('deg-rad-toggle');
        this.historyList = document.getElementById('history-list');

        this.bindEvents();
    }

    bindEvents() {
        document.querySelector('.keypad').addEventListener('click', (e) => {
            const btn = e.target.closest('.btn');
            if (!btn) return;
            
            if (btn.classList.contains('btn-num')) {
                this.handleNumber(btn.dataset.val);
            } else if (btn.classList.contains('btn-op') || btn.classList.contains('btn-sci')) {
                this.handleOperator(btn.dataset.action);
            } else if (btn.dataset.action === 'calculate') {
                this.calculate();
            } else if (btn.dataset.action === 'ac') {
                this.clearAll();
            } else if (btn.dataset.action === 'backspace') {
                this.backspace();
            } else if (['mc', 'm-plus', 'm-minus', 'mr'].includes(btn.dataset.action)) {
                this.handleMemory(btn.dataset.action);
            }
        });

        this.modeToggle.addEventListener('change', (e) => {
            this.setMode(!e.target.checked); // checked = rad
        });

        document.getElementById('clear-history').addEventListener('click', () => {
            this.history = [];
            this.renderHistory();
        });

        // Keyboard support
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
    }

    handleKeyboard(e) {
        let key = e.key;
        if (/[0-9.]/.test(key)) {
            this.handleNumber(key);
            e.preventDefault();
        } else if (['+', '-', '*', '/'].includes(key)) {
            let actionMap = {'+': 'add', '-': 'subtract', '*': 'multiply', '/': 'divide'};
            this.handleOperator(actionMap[key]);
            e.preventDefault();
        } else if (key === '^') {
            this.handleOperator('power');
            e.preventDefault();
        } else if (key === '%') {
            this.handleOperator('percent');
            e.preventDefault();
        } else if (key === 'Enter' || key === '=') {
            this.calculate();
            e.preventDefault();
        } else if (key === 'Backspace') {
            this.backspace();
            e.preventDefault();
        } else if (key === 'Escape') {
            this.clearAll();
            e.preventDefault();
        } else if (key === '(' || key === ')') {
            this.handleOperator(key === '(' ? 'open-paren' : 'close-paren');
            e.preventDefault();
        }
    }

    updateDisplay() {
        this.mainDisplay.innerText = this.expression === '' ? '0' : this.expression;
    }

    handleNumber(val) {
        this.errorIndicator.classList.add('hidden');
        if (this.newInputReset) {
            this.expression = '';
            this.newInputReset = false;
        }
        
        // Prevent multiple decimals
        const tokens = this.expression.split(/[\+\-\*\/\^\(\)]/);
        const lastToken = tokens[tokens.length - 1];
        if (val === '.' && lastToken.includes('.')) return;

        this.expression += val;
        this.updateDisplay();
    }

    handleOperator(action) {
        this.errorIndicator.classList.add('hidden');
        this.newInputReset = false;

        const actionMap = {
            'add': '+',
            'subtract': '-',
            'multiply': '*',
            'divide': '/',
            'percent': '%', /* needs parser support or converted inline */
            'sin': 'sin(',
            'cos': 'cos(',
            'tan': 'tan(',
            'log': 'log(',
            'ln': 'ln(',
            'sqrt': 'sqrt(',
            'power': '^',
            'square': '^2',
            'pi': 'π',
            'e': 'e',
            'fact': '!',
            'open-paren': '(',
            'close-paren': ')'
        };

        if (action === 'percent') {
            // Basic percent handling: insert / 100
            this.expression += '/100';
            this.updateDisplay();
            return;
        }

        let symbol = actionMap[action];
        if (symbol) {
            // Prevent two consecutive basic operators (e.g., ++, *+)
            const lastChar = this.expression.slice(-1);
            if (['+', '*', '/', '^'].includes(lastChar) && ['+', '*', '/', '^'].includes(symbol)) {
                this.expression = this.expression.slice(0, -1) + symbol;
            } else {
                this.expression += symbol;
            }
        }
        
        this.updateDisplay();
    }

    backspace() {
        if (this.newInputReset) {
            this.expression = '';
            this.newInputReset = false;
        } else {
            this.expression = this.expression.slice(0, -1);
        }
        this.errorIndicator.classList.add('hidden');
        this.updateDisplay();
    }

    clearAll() {
        this.expression = '';
        this.historyDisplay.innerText = '';
        this.errorIndicator.classList.add('hidden');
        this.newInputReset = false;
        this.updateDisplay();
    }

    setMode(isDeg) {
        this.isDegMode = isDeg;
        if (isDeg) {
            this.modeIndicatorDeg.classList.add('active');
            this.modeIndicatorRad.classList.remove('active');
            this.modeToggle.checked = false;
        } else {
            this.modeIndicatorDeg.classList.remove('active');
            this.modeIndicatorRad.classList.add('active');
            this.modeToggle.checked = true;
        }
    }

    handleMemory(action) {
        // Evaluate current expression for memory actions if we have an expression, otherwise 0
        let val = 0;
        try {
            val = this.expression ? calculateExpression(this.expression, this.isDegMode) : 0;
        } catch(e) { }

        switch (action) {
            case 'mc':
                this.memory = 0;
                this.memIndicator.classList.add('hidden');
                break;
            case 'm-plus':
                this.memory += val;
                this.memIndicator.classList.remove('hidden');
                this.newInputReset = true;
                break;
            case 'm-minus':
                this.memory -= val;
                this.memIndicator.classList.remove('hidden');
                this.newInputReset = true;
                break;
            case 'mr':
                // Append memory value to expression
                if (this.newInputReset) {
                    this.expression = this.memory.toString();
                    this.newInputReset = false;
                } else {
                    this.expression += this.memory.toString();
                }
                this.updateDisplay();
                break;
        }
    }

    calculate() {
        if (!this.expression) return;
        
        try {
            const originalEx = this.expression;
            const result = calculateExpression(this.expression, this.isDegMode);
            this.historyDisplay.innerText = `${originalEx} =`;
            this.expression = result.toString();
            this.updateDisplay();
            
            this.addToHistory(originalEx, result);
            this.newInputReset = true;
            this.errorIndicator.classList.add('hidden');
        } catch (e) {
            this.errorIndicator.classList.remove('hidden');
        }
    }

    addToHistory(expr, result) {
        this.history.unshift({ expr, result });
        if (this.history.length > 20) this.history.pop();
        this.renderHistory();
    }

    renderHistory() {
        this.historyList.innerHTML = '';
        this.history.forEach(item => {
            const li = document.createElement('li');
            li.className = 'history-item';
            li.innerHTML = `
                <div class="history-expr">${item.expr}</div>
                <div class="history-res">${item.result}</div>
            `;
            li.addEventListener('click', () => {
                this.expression = item.result.toString();
                this.historyDisplay.innerText = `ans: ${item.expr}`;
                this.newInputReset = true;
                this.updateDisplay();
            });
            this.historyList.appendChild(li);
        });
    }
}
