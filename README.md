# Majed Islamic Companion

An interactive Islamic companion web application built with **Next.js**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, and **Framer Motion** for quick learning and exhibition use.

## Features

- **Namaz Posture Guide:** Step-by-step prayer posture walkthroughs (`NamazPostureFigure`) with prayer selection (*Fajr, Dhuhr, Asr, Maghrib, Isha*), auto-play, audience modes (*Kid, Teen, Elder*), and posture/Prophet quizzes.
- **Rabbana Duas Slider:** Browse all 40 Quranic *Rabbana* supplications with Arabic script, transliteration, English and Urdu meanings, finger touch/pointer drag sliding, and next/previous controls.
- **Halal & Haram Guide:** Clear examples and explanations filtered by *All*, *Halal*, or *Haram*.
- **Zakat Calculator:** Supports multiple currencies (*INR, OMR, PKR, BDT, USD, EUR*), automatic gold or silver *Nisab* calculation, 2.5% Zakat calculation, and summary sharing.
- **Community Outreach:** Highlights community welfare, education, and health initiatives.

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev

Open http://localhost:3000 in your browser to view the app.

Project Structure
app/ — Next.js App Router pages, layout, and global styles

components/ — UI components and posture figures

data/ — Namaz step data

lib/ — Zakat calculation, voice guidance, and utility helpers

Author
Abdur Rahmaan — LinkedIn · GitHub
