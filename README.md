# Level 1 — Task 2: Interactive Form

A clean, responsive interactive registration form built with HTML, CSS, and vanilla JavaScript.

## Features

- **Input Validation**: Validates required fields, full name, email format, phone number (10–15 digits), password strength (8+ chars, uppercase, lowercase, number, special character), and password confirmation.
- **Dynamic Error Messages (No Page Reload)**: Uses `e.preventDefault()` to show real-time inline error messages and a submission confirmation summary without reloading the page.
- **Focus & Blur UX**: Highlights active fields and reveals helper hints on `focus`, validates immediately on `blur`, and updates password strength and errors live on `input`.
- **Clean Styling**: Centered card with a dark gradient header, dark blue primary submit button, password show/hide toggle, and mobile-friendly layout.

## Files

- `index.html` — Form markup and confirmation view
- `styles.css` — Layout, validation states, strength meter, and responsive styles
- `script.js` — Validation logic, event listeners, and submission handling

## How to Run

Open `index.html` in any web browser.
