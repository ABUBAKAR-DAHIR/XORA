# XORA SaaS Landing Page

This is a modern SaaS landing page built with **React** and **Vite**.  
It provides a clean, responsive template to showcase your product or service, with fast Hot Module Replacement (HMR) and ESLint configuration for clean code.

This project was inspired by a YouTube tutorial and adapted to build a production-ready landing page.

## Features

- **React + Vite** — Minimal setup for fast development and builds
- **Tailwind CSS** — Utility-first styling for flexible UI design
- **Responsive Layout** — Works on mobile, tablet, and desktop
- **Reusable Components** — Easy to customize sections for your needs

## Plugins

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled.  
Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Project Structure

```plaintext
my_xora_2/
│
├── public/
│   ├── images/
│   │   ├── bg-outlines-fill.png
│   │   ├── bg-outlines.svg
│   │   ├── check.png
│   │   ├── circle.svg
│   │   ├── close.svg
│   │   ├── detail-1.png
│   │   ├── detail-2.png
│   │   ├── detail-3.png
│   │   ├── detail-4.png
│   │   ├── docs.svg
│   │   ├── faq-logo.svg
│   │   ├── feature-1.png
│   │   ├── feature-2.png
│   │   ├── hero.png
│   │   ├── hexagon.svg
│   │   ├── lines.svg
│   │   ├── logos/
│   │   ├── magic.svg
│   │   ├── magictouch.svg
│   │   ├── plan-1.png
│   │   ├── plan-2.png
│   │   ├── plan-3.png
│   │   ├── screen.jpg
│   │   ├── socials/
│   │   ├── testimonials/
│   │   ├── triangle.svg
│   │   ├── xora.svg
│   │   └── zap.svg
│   └── favicon.ico
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── constants/
│   ├── sections/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tailwind.config.js
├── vite.config.js
└── README.md

## How to Clone & Tweak

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ABUBAKAR-DAHIR/XORA.git
   cd XORA
   ```

2. **Install dependencies:**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Customize the project:**
   - Edit components inside the `src/components/` folder
   - Update sections inside the `src/sections/` folder
   - Modify styles in `src/index.css` or `tailwind.config.js`
   - Change static assets in the `public/` folder

## Live Demo

Check the live site here: [https://xora-saas-page.netlify.app/](https://xora-saas-page.netlify.app/)

## License

MIT License — feel free to use and modify.
```
