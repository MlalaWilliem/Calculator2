const display = document.getElementById("display");

        function appendToDisplay(input) {
            if (display.value === '0' || display.value === 'Error') {
                display.value = input;
            } else {
                display.value += input;
            }
        }

        function clearDisplay() {
            display.value = "0";
        }

        function calculate() {
            try {
                if (!display.value || display.value === 'Error') return;
                
                // Safer evaluation than eval
                const result = Function(`'use strict'; return (${display.value})`)();
                
                if (!isFinite(result)) {
                    throw new Error('Invalid result');
                }
                
                // Round to avoid floating point issues
                display.value = Math.round(result * 100000000) / 100000000;
            } catch (error) {
                display.value = "Error";
                setTimeout(() => clearDisplay(), 1500);
            }
        }

        // Keyboard support
        document.addEventListener('keydown', (e) => {
            if (/[0-9+\-*\/.]/.test(e.key)) {
                appendToDisplay(e.key);
            } else if (e.key === 'Enter' || e.key === '=') {
                e.preventDefault();
                calculate();
            } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
                clearDisplay();
            } else if (e.key === 'Backspace') {
                e.preventDefault();
                if (display.value.length > 1) {
                    display.value = display.value.slice(0, -1);
                } else {
                    display.value = '0';
                }
            }
        });