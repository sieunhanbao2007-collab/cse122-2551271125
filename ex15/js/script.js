document.addEventListener('DOMContentLoaded', () => {
    const phepTinhEl = document.getElementById('phep-tinh');
    const ketQuaEl = document.getElementById('ket-qua');
    const buttons = document.querySelectorAll('.btn');

    let expression = '';
    let justEvaluated = false;

    function updateDisplay() {
        phepTinhEl.textContent = expression || '0';
    }

    // Safe mathematical expression parser (Shunting-yard + RPN evaluation)
    function evaluateSafe(expr) {
        // Normalize visual operators to standard math operators
        let normalized = expr
            .replace(/×/g, '*')
            .replace(/÷/g, '/')
            .replace(/−/g, '-')
            .replace(/\s+/g, '');

        if (!normalized) return 0;

        // Validate allowed characters only
        if (!/^[0-9+\-*/().%]+$/.test(normalized)) {
            throw new Error('Ký tự không hợp lệ');
        }

        // Tokenize numbers, operators, and parentheses
        const tokens = [];
        let i = 0;
        while (i < normalized.length) {
            const ch = normalized[i];

            // Handle unary minus or plus at start or after '(' or operator
            const isUnary = (ch === '-' || ch === '+') &&
                (tokens.length === 0 ||
                 tokens[tokens.length - 1] === '(' ||
                 ['+', '-', '*', '/'].includes(tokens[tokens.length - 1]));

            if (/[0-9.]/.test(ch) || isUnary) {
                let numStr = ch;
                i++;
                while (i < normalized.length && /[0-9.]/.test(normalized[i])) {
                    numStr += normalized[i];
                    i++;
                }
                if (numStr === '+' || numStr === '-' || numStr === '.' || (numStr.match(/\./g) || []).length > 1) {
                    throw new Error('Số không hợp lệ');
                }
                tokens.push(parseFloat(numStr));
            } else if (['+', '-', '*', '/', '%', '(', ')'].includes(ch)) {
                // Support implicit multiplication like 2(3) or (2)(3)
                if (ch === '(' && tokens.length > 0) {
                    const prev = tokens[tokens.length - 1];
                    if (typeof prev === 'number' || prev === ')') {
                        tokens.push('*');
                    }
                }
                tokens.push(ch);
                i++;
            } else {
                throw new Error('Cú pháp không hợp lệ');
            }
        }

        // Convert infix tokens to Reverse Polish Notation (RPN)
        const precedence = { '+': 1, '-': 1, '*': 2, '/': 2, '%': 3 };
        const outputQueue = [];
        const opStack = [];

        for (let t = 0; t < tokens.length; t++) {
            const token = tokens[t];
            if (typeof token === 'number') {
                outputQueue.push(token);
            } else if (token === '%') {
                // Postfix percentage operator (divides preceding value by 100)
                outputQueue.push('%');
            } else if (['+', '-', '*', '/'].includes(token)) {
                while (
                    opStack.length > 0 &&
                    opStack[opStack.length - 1] !== '(' &&
                    precedence[opStack[opStack.length - 1]] >= precedence[token]
                ) {
                    outputQueue.push(opStack.pop());
                }
                opStack.push(token);
            } else if (token === '(') {
                opStack.push(token);
            } else if (token === ')') {
                while (opStack.length > 0 && opStack[opStack.length - 1] !== '(') {
                    outputQueue.push(opStack.pop());
                }
                if (opStack.length === 0) {
                    throw new Error('Thiếu dấu mở ngoặc');
                }
                opStack.pop(); // Discard '('
            }
        }

        while (opStack.length > 0) {
            const top = opStack.pop();
            if (top === '(' || top === ')') {
                throw new Error('Dấu ngoặc không khớp');
            }
            outputQueue.push(top);
        }

        // Evaluate RPN stack
        const evalStack = [];
        for (const token of outputQueue) {
            if (typeof token === 'number') {
                evalStack.push(token);
            } else if (token === '%') {
                if (evalStack.length < 1) throw new Error('Lỗi cú pháp %');
                const a = evalStack.pop();
                evalStack.push(a / 100);
            } else {
                if (evalStack.length < 2) throw new Error('Biểu thức thiếu toán hạng');
                const b = evalStack.pop();
                const a = evalStack.pop();
                switch (token) {
                    case '+':
                        evalStack.push(a + b);
                        break;
                    case '-':
                        evalStack.push(a - b);
                        break;
                    case '*':
                        evalStack.push(a * b);
                        break;
                    case '/':
                        if (b === 0) throw new Error('Không thể chia cho 0');
                        evalStack.push(a / b);
                        break;
                }
            }
        }

        if (evalStack.length !== 1 || Number.isNaN(evalStack[0]) || !Number.isFinite(evalStack[0])) {
            throw new Error('Lỗi tính toán');
        }

        // Fix floating-point precision issues (e.g., 0.1 + 0.2 = 0.3)
        return Math.round(evalStack[0] * 1e10) / 1e10;
    }

    function appendInput(val) {
        const operators = ['+', '-', '×', '÷'];
        if (justEvaluated) {
            if (operators.includes(val)) {
                // Continue calculating with previous result
                expression = ketQuaEl.textContent !== 'Lỗi' ? ketQuaEl.textContent + val : val;
            } else {
                expression = val;
            }
            justEvaluated = false;
        } else {
            // Prevent consecutive binary operators (except minus after open parenthesis)
            const lastChar = expression.slice(-1);
            if (operators.includes(val) && operators.includes(lastChar)) {
                expression = expression.slice(0, -1) + val;
            } else {
                expression += val;
            }
        }
        updateDisplay();
    }

    function clearAll() {
        expression = '';
        justEvaluated = false;
        phepTinhEl.textContent = '0';
        ketQuaEl.textContent = '0';
    }

    function calculate() {
        if (!expression) return;
        try {
            const result = evaluateSafe(expression);
            ketQuaEl.textContent = result;
            justEvaluated = true;
        } catch (err) {
            ketQuaEl.textContent = 'Lỗi';
            justEvaluated = true;
        }
    }

    // Mouse / Touch events
    buttons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            const value = btn.dataset.value;

            if (action === 'clear') {
                clearAll();
            } else if (action === 'equal') {
                calculate();
            } else if (value !== undefined) {
                appendInput(value);
            }
        });
    });

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        const key = e.key;
        if (/^[0-9.()]$/.test(key)) {
            e.preventDefault();
            appendInput(key);
        } else if (key === '+') {
            e.preventDefault();
            appendInput('+');
        } else if (key === '-') {
            e.preventDefault();
            appendInput('-');
        } else if (key === '*') {
            e.preventDefault();
            appendInput('×');
        } else if (key === '/') {
            e.preventDefault();
            appendInput('÷');
        } else if (key === 'Enter' || key === '=') {
            e.preventDefault();
            calculate();
        } else if (key === 'Escape' || key === 'c' || key === 'C') {
            e.preventDefault();
            clearAll();
        } else if (key === 'Backspace') {
            e.preventDefault();
            if (justEvaluated) {
                clearAll();
            } else {
                expression = expression.slice(0, -1);
                updateDisplay();
            }
        }
    });
});
