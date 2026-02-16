# SimpleCalculator

**SimpleCalculator** is a lightweight, browser‑based calculator that performs basic arithmetic operations. It runs entirely in the client without any build tools or server dependencies.

---

## Features
- **Basic Operations**: Addition, subtraction, multiplication, and division.
- **Clear & Delete**: Clear the entire input or delete the last character.
- **Keyboard Support**: Use your keyboard for numbers, operators, `Enter` to evaluate, and `Esc` to clear.
- **Error Handling**: Gracefully handles division by zero and displays a friendly error message.
- **Responsive UI**: Works on desktop and mobile browsers.

---

## Prerequisites
- A modern web browser (Chrome, Firefox, Edge, Safari, etc.).
- No additional build tools or server setup required.

---

## Setup Instructions
1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/simplecalculator.git
   cd simplecalculator
   ```
2. **Open the application**
   - Locate the `index.html` file in the project root.
   - Open it directly in your web browser (double‑click the file or drag it into a browser window).

---

## Usage Guide
### Button Layout
- **Digits (0‑9)**: Input numbers.
- **Operators (+, -, *, /)**: Perform arithmetic.
- **`=`**: Evaluate the current expression.
- **`C`**: Clear the entire display.
- **`⌫` (Delete)**: Remove the last character.

### Keyboard Shortcuts
| Key | Action |
|-----|--------|
| `0`‑`9` | Enter numbers |
| `+`, `-`, `*`, `/` | Operators |
| `Enter` or `=` | Evaluate |
| `Backspace` | Delete last character |
| `Esc` | Clear display |

### Error Handling
- **Division by zero**: The calculator detects attempts to divide by zero and displays `Error: Division by zero` instead of crashing.
- **Invalid expressions**: Any malformed expression results in a generic `Error` message, prompting the user to correct the input.

---

## File Structure
```
SimpleCalculator/
│
├─ index.html      # Main HTML page containing the calculator UI.
├─ styles.css      # CSS file for styling the calculator (layout, colors, responsiveness).
├─ script.js       # JavaScript logic handling button clicks, keyboard input, calculations, and error handling.
└─ README.md       # Project documentation (this file).
```
- **`index.html`** – Sets up the calculator layout, includes the stylesheet and script, and defines the button elements.
- **`styles.css`** – Provides visual styling, ensuring the calculator looks clean and works well on various screen sizes.
- **`script.js`** – Contains all interactive functionality: parsing input, performing calculations, handling keyboard events, and managing error states.

---

## Screenshot
![Calculator Screenshot](path/to/screenshot.png)  <!-- Replace with actual screenshot path -->

---

## Contributing (Optional)
Contributions are welcome! If you'd like to improve SimpleCalculator:
1. Fork the repository.
2. Create a new branch for your feature or bug fix.
3. Ensure the UI remains responsive and the existing functionality is not broken.
4. Submit a pull request with a clear description of your changes.

---

*Enjoy using SimpleCalculator for quick calculations!*