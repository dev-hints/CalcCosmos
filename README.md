# Modern Scientific Calculator

A fully functional, responsive, and beautifully designed scientific calculator built from scratch using pure HTML, CSS, and Vanilla JavaScript.

## Features

- **Standard Operations:** Addition, subtraction, multiplication, and division.
- **Scientific Functions:** Trigonometric functions (sin, cos, tan), logarithmic functions (log, ln), square, square root, power, and percent operations.
- **Factorial & Constants:** Support for factorials (`!`), Pi (`π`), and Euler's number (`e`).
- **Parentheses Support:** Follows exact mathematical operator precedence (BODMAS).
- **Radian & Degree Modes:** Toggle seamlessly between RAD and DEG modes for all trigonometric functions.
- **Memory Operations:** Native support for memory save (`M+`), memory subtract (`M-`), memory clear (`MC`), and memory recall (`MR`).
- **Calculation History:** Fully interactable history panel storing past calculations.
- **Keyboard Support:** Full native keyboard mapping allowing physical numbers, operators, Enter (`=`), and Backspace logic.
- **No `eval()` Engine:** Includes a robust, custom-built expression parser using the Shunting Yard algorithm ensuring maximal mathematical control and safety.

## Technology Stack

- **Frontend core:** HTML5 and CSS3
- **Logic & Parsing:** Vanilla JavaScript (ES6 Modules)
- **Design Aesthetic:** Glassmorphism UI, CSS Grid, Inter & Orbitron typography.
- **Build tool:** None (Zero dependencies).

## Project Structure

```text
├── index.html            # Main markup and layout grid
├── main.js               # Application entry point
├── components/
│   └── Calculator.js     # Manages the calculator UI state and logical binding
├── styles/
│   └── main.css          # Design system, glassmorphism, and responsive breakpoints
└── utils/
    ├── mathFunctions.js  # Helpers for operations, factorials, and trig conversions
    └── parser.js         # Custom Shunting Yard Lexer/Parser engine
```

## Getting Started

Because this project is built entirely on client-side web technologies and contains zero framework dependencies, running it is exceptionally easy:

1. Clone or download the repository logic.
2. Serve the directory using any static local web server (e.g. `python3 -m http.server 8000` or the VSCode **Live Server** extension).
3. Open the hosted `index.html` file in any modern web browser.

---

> Built with modern coding methodologies focusing on separation of concerns, visual polish, and raw mathematical precision.
