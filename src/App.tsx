import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/layout/Navbar';
import { Dashboard } from './pages/Dashboard';
import { UploadCenter } from './pages/UploadCenter';
import { StudyLibrary } from './pages/StudyLibrary';
import { QuizGenerator } from './pages/QuizGenerator';
import { FlashcardGenerator } from './pages/FlashcardGenerator';
import { Leaderboard } from './pages/Leaderboard';
import { Profile } from './pages/Profile';
import { Analytics } from './pages/Analytics';
import { BossBattle } from './pages/BossBattle';

function App() {
  return (
    <div className="min-h-screen bg-dark text-slate-200">
      <BrowserRouter>
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/upload" element={<UploadCenter />} />
            <Route path="/library" element={<StudyLibrary />} />
            <Route path="/quiz/:fileId" element={<QuizGenerator />} />
            <Route path="/flashcards/:fileId" element={<FlashcardGenerator />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/boss-battle" element={<BossBattle />} />
          </Routes>
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;
