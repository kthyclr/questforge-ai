# QuestForge AI 🛡️

QuestForge AI turns boring study materials into an epic RPG-style learning adventure. Upload PDFs, notes, or textbooks, and the app will forge interactive quizzes, flashcards, and high-stakes Boss Battles.

## ✨ Features

- **Forge System** — Drag & drop PDF/DOCX files for instant processing
- **Quiz Mode** — Answer generated questions and earn XP
- **Flashcard Mastery** — Spaced-repetition style card review
- **Boss Arena** — Timed, high-pressure battle mode
- **Gamified Stats** — XP, levels, streaks, and achievement badges
- **Global Leaderboard** — Compete against other scholars
- **Analytics Dashboard** — Study patterns, accuracy, and subject mastery

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🛠️ Tech Stack

- **React 18 + Vite**
- **TypeScript**
- **Zustand** — State management
- **Framer Motion** — Animations
- **Tailwind CSS** — Styling
- **Lucide React** — Icons

## 📁 Project Structure

```
src/
├── components/
│   └── layout/
│       └── Navbar.tsx
├── pages/
│   ├── Dashboard.tsx
│   ├── UploadCenter.tsx
│   ├── StudyLibrary.tsx
│   ├── QuizGenerator.tsx
│   ├── FlashcardGenerator.tsx
│   ├── Leaderboard.tsx
│   ├── Profile.tsx
│   ├── Analytics.tsx
│   └── BossBattle.tsx
├── store/
│   └── useStore.ts
├── types/
│   └── index.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 🚀 Deploy to Vercel

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repo
3. Click Deploy — done!
