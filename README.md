A simple browser-based calculator built with HTML, CSS, and jQuery.

## Features

- Basic arithmetic: addition, subtraction, multiplication, and division
- Decimal point support
- Clear (CLR) and backspace functionality
- Dark theme with a bold serif display and accent-colored operator keys

## Files

| File         | Description                                      |
|--------------|---------------------------------------------------|
| `index.html` | Page structure and calculator layout (table-based)|
| `style.css`  | Visual styling for the calculator                 |
| `script.js`  | Calculator logic (input handling, calculation)     |

## Usage

1. Make sure `index.html`, `style.css`, and `script.js` are in the same folder.
2. Open `index.html` in any modern web browser.
3. Click the number and operator keys to build an expression, then press `=` to evaluate.
   - `CLR` clears the entire input.
   - `Back` deletes the last character.

## Dependencies

- [jQuery 4.0.0](https://code.jquery.com/jquery-4.0.0.min.js) (loaded via CDN)

## Customization

The calculator's look is controlled entirely by `style.css`. Key style hooks:

- `#display` — the input field showing the current expression/result
- `td` — number and utility keys (CLR, Back)
- `tr td:nth-child(4)` — operator keys (÷, ×, −, +)
- `tr:nth-child(5) td:first-child` — the `=` key

Swap colors, fonts, or spacing in `style.css` to restyle without touching the HTML or JS.

## License

Free to use and modify for personal or educational purposes.
