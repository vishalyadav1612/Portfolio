# Vishal Yadav - AI Engineer & Data Analyst Portfolio

[![Next.js 15](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-CSS_v4-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Vercel](https://img.shields.io/badge/Vercel-Deploy-black?style=for-the-badge&logo=vercel)](https://vercel.com/)

A modern, premium, ATS-friendly, and fully responsive personal portfolio website for **Vishal Yadav**. This project is built using a state-of-the-art developer theme with glassmorphic cards, glowing radial gradients, a canvas-based interactive neural network particle background, smooth scroll reveals, active tab tracking, dark/light theme options, and custom print-media configurations that output a perfect black-and-white A4 PDF resume.

---

## 🚀 Key Features

- 🌌 **AI-Themed Dark/Light Mode**: Elegant neon color schemes tailored for AI, machine learning, and data analytics (cyan, blue, and purple gradients).
- 🧬 **Interactive Neural Particle Backdrop**: Custom canvas-based nodes rendering connecting links, responsive to mouse cursor proximity.
- ⌨️ **Typing Text Animation**: Loops dynamically through key specialties ("AI Engineer", "Data Analyst", "Machine Learning Enthusiast").
- 🗃️ **Dynamic Projects Portfolio Filter**: Fast category filtering (Generative AI, ML, Data Analytics) using smooth Framer Motion layouts.
- 📝 **ATS-Compliant Printable Resume**: Beautiful on-screen preview combined with `@media print` style overrides so clicking "Print/Save PDF" generates a high-quality 1-page resume document.
- ✉️ **Contact Form Integration**: Standard field validations linked with EmailJS, complete with interactive canvas-confetti bursts on success.
- 📈 **SEO & Structured Data Optimized**: Formatted with Google JSON-LD schema, Twitter cards, robots tags, and responsive headings hierarchy.

---

## 📁 Project Structure

```text
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css         # Tailwind v4 theme, glassmorphic utilities, and print overrides
│   │   ├── layout.tsx          # Google fonts, ThemeProvider wrapper, SEO, and JSON-LD schema
│   │   └── page.tsx            # Structural assembly of portfolio sections
│   ├── components/
│   │   ├── About.tsx           # Personal summary & statistics cards
│   │   ├── Certifications.tsx # Credentials grid with hover indicators
│   │   ├── Contact.tsx         # Input-validated form with EmailJS bindings & confetti
│   │   ├── Education.tsx       # Visual timeline for academic specializations
│   │   ├── Experience.tsx      # Vertical timeline for internship roles
│   │   ├── Footer.tsx          # Copyright details and floating scroll-to-top button
│   │   ├── Hero.tsx            # Typing loop titles, CTA, and SVG orbital neural system
│   │   ├── Navbar.tsx          # Sticky glassmorphic nav header & theme switch toggles
│   │   ├── ParticleBackground.tsx # High-performance canvas-based interactive network
│   │   ├── PrintableResume.tsx # Hidden print-only ATS resume format for PDF exports
│   │   ├── Projects.tsx        # Sorting grid with key metric check marks & GitHub links
│   │   ├── ResumeDownload.tsx  # Interactive resume block with print triggers
│   │   └── ThemeProvider.tsx   # React context provider managing dark/light modes
│   └── data/
│       └── portfolioData.ts    # Single source of truth containing all bio, skills, and projects
├── public/                     # Icons, logos, and global static assets
├── vercel.json                 # Routing and optimization configurations for Vercel
├── next.config.ts              # Next.js compiler preferences
└── tsconfig.json               # TypeScript configuration parameters
```

---

## 🛠️ Local Installation Guide

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18.17.0 or higher recommended) and npm installed.

### 1. Clone the project and navigate inside
```bash
cd portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a file named `.env.local` in the root directory of your project and paste your EmailJS details:
```env
# Public key, template ID, and service ID from your EmailJS dashboard
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```
*Note: If these variables are not provided, the contact form will automatically fall back to sandbox mode, simulating a successful delivery with console warnings so you can test transitions easily.*

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 📦 Production Compiling & Export

To compile the application to a optimized standalone production bundle:
```bash
npm run build
```

To run the compiled production bundle locally:
```bash
npm run start
```

---

## ☁️ Deployment on Vercel

The easiest way to deploy this portfolio is using Vercel:

1. Push your code repository to GitHub/GitLab.
2. Log into [Vercel](https://vercel.com/) and click **Add New Project**.
3. Select this repository and click **Import**.
4. In the **Environment Variables** panel, add:
   - `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
   - `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
   - `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
5. Click **Deploy**. Vercel will automatically read your `vercel.json` routing configuration.
