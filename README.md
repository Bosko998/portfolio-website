# Portfolio Website 2.0

A modern, single-page portfolio website built with Next.js 14+ (App Router), React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- 🎨 Modern glassmorphism design with neon accents
- 🚀 Smooth animations powered by Framer Motion
- 📱 Fully responsive design
- ⚡ Built with Next.js 14+ App Router
- 🎯 TypeScript for type safety
- 🌙 Dark theme with custom color palette
- 📄 Single-page application with smooth scrolling

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Add your assets:
   - Place your avatar image at `public/images/portfolio.JPG`
   - Place your resume PDF at `public/Bosko-Nikolic.pdf`

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
portfolio-website-2.0/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Main single-page portfolio
│   └── globals.css         # Global styles + Tailwind
├── components/
│   ├── ui/                 # Reusable UI components
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Experience.tsx
│   ├── Education.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── Navigation.tsx
├── data/
│   └── portfolio.json      # Centralized data model
└── lib/
    └── utils.ts            # Utility functions
```

## Customization

All content is driven by `data/portfolio.json`. Edit this file to update your portfolio information without touching the code.

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- Next.js 14+
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React (icons)
- FormSubmit (contact form)