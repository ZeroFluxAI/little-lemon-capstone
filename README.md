# Little Lemon Restaurant — Table Reservation App

Meta Front-End Developer Capstone Project built with React, React Router, semantic HTML5, responsive CSS, and Jest / React Testing Library.

## Features
- **Brand-Consistent UX/UI**: Styled with Little Lemon's official palette (`#495E57`, `#F4CE14`, `#EDEFEE`) and typography (`Markazi Text` and `Karla`).
- **Interactive Table Booking Flow**: Real-time available time slots via `fetchAPI`, reducer-managed state (`initializeTimes` / `updateTimes`), and confirmation screen via `submitAPI`.
- **Client-Side Validation & Edge Cases**: Validates past dates, guest counts (1–10), required customer name/email, and empty slot states with clear error messages.
- **Accessibility**: Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), `aria-label`, `aria-live="polite"` error announcements, and keyboard-friendly controls.
- **Unit Tests**: Automated tests covering time-slot reducer functions, form validation, accessibility attributes, and submission flow.

## Setup & Installation

1. Clone the repository:
   ```bash
   git clone <your-github-repo-url>
   cd little-lemon-capstone
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. Run unit tests:
   ```bash
   npm test
   ```
