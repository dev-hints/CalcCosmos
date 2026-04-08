import { Calculator } from './components/Calculator.js';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize the calculator application
    window.app = new Calculator();
    
    // Add subtle reveal animations
    setTimeout(() => {
        document.querySelector('.app-container').classList.add('visible');
    }, 100);
});
