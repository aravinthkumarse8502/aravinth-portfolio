# Aravinthkumar K

[Live portfolio](https://aravinthkumarse8502.vercel.app/) · React, Vite and Tailwind CSS

With Node.js 22.12+ and npm, run npm ci --legacy-peer-deps then npm run dev.
Open the printed URL. Run npm run build to generate dist for static hosting.

- index.html — document shell
- src/main.jsx — page layout
- src/components/ — reusable sections, interactions and contact form
- src/locales/ — English and Tamil content. Keep the same keys in both files.
- src/i18n.js — language detection and saved preferences
- src/style.css — responsive layout and typography
- public/ — profile.png, localized résumés, project illustrations and cursor
- vite.config.js — Tailwind integration
- package.json and package-lock.json — scripts and pinned dependencies

Run `node verify-locales.cjs` to check both languages and their linked assets. The contact form opens a draft in the visitor's default email client.

## Cursor and VS Code
Open the extracted folder containing package.json. Install Node.js 22.12+ first.
Choose Terminal > Run Task > Install dependencies once, then Run Task > Run portfolio.
Alternatively run npm ci and npm run dev in the integrated terminal.
Edit src/main.jsx (React JavaScript) and src/style.css. Stop with Ctrl+C.
