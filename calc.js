const screen = document.querySelector('.screen'); 
const buttons = document.querySelectorAll('button'); 
let currentInput = '';

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent;

        if (value === 'AC') {
            currentInput = '';
            screen.textContent = '';
        } else if (value === 'DEL') {
            currentInput = currentInput.slice(0, -1);
            screen.textContent = currentInput;
        } else if (value === '=') {
            try {
                currentInput = eval(currentInput).toString();
                screen.textContent = currentInput;
            } catch {
                screen.textContent = 'Error';
                currentInput = '';
            }
        } else if (value === '%') {
            try {
                currentInput = (eval(currentInput) / 100).toString();
                screen.textContent = currentInput;
            } catch {
                screen.textContent = 'Error';
                currentInput = '';
            }
        } else {
            // منع وجود عمليتين متتاليتين
            const lastChar = currentInput.slice(-1);
            if ('+-*/'.includes(value)) {
                if ('+-*/'.includes(lastChar)) {
                    currentInput = currentInput.slice(0, -1) + value;
                } else {
                    currentInput += value;
                }
            } else if (value === '.') {
                // منع نقطتين في نفس الرقم
                const numbers = currentInput.split(/[\+\-\*\/]/);
                const lastNumber = numbers[numbers.length - 1];
                if (!lastNumber.includes('.')) {
                    currentInput += value;
                }
            } else {
                currentInput += value;
            }
            screen.textContent = currentInput;
        }
    });
});
