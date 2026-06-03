import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sword, Zap, Skull, Heart } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';

const BOSS_QUESTIONS = [
  { q: "What algorithm trains neural networks?", a: "Backpropagation", wrong: ["Gradient Boost", "Random Forest", "K-Means"] },
  { q: "Which layer detects features in a CNN?", a: "Convolutional", wrong: ["Pooling", "Dropout", "Flatten"] },
  { q: "Overfitting means the model...", a: "Memorizes training data", wrong: ["Is too simple", "Has low accuracy", "Runs too slow"] },
];

export const BossBattle = () => {
  const [bossHealth, setBossHealth] = useState(100);
  const [playerHealth, setPlayerHealth] = useState(100);
  const [timer, setTimer] = useState(60);
  const [gameState, setGameState] = useState<'intro' | 'active' | 'victory' | 'defeat'>('intro');
  const [qIdx, setQIdx] = useState(0);
  const [shake, setShake] = useState(false);
  const { addXP, unlockBadge } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (gameState === 'active' && timer > 0) {
      interval = setInterval(() => setTimer(t => t - 1), 1000);
    } else if (timer === 0 && gameState === 'active') {
      setGameState('defeat');
    }
    return () => clearInterval(interval);
  }, [gameState, timer]);

  const handleAnswer = (answer: string) => {
    const correct = answer === BOSS_QUESTIONS[qIdx % BOSS_QUESTIONS.length].a;

    if (correct) {
      const newBossHP = Math.max(0, bossHealth - 34);
      setBossHealth(newBossHP);
      if (newBossHP <= 0) {
        setGameState('victory');
        addXP(500);
        unlockBadge('3');
        return;
      }
      setQIdx(i => i + 1);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
      const newPlayerHP = Math.max(0, playerHealth - 25);
      setPlayerHealth(newPlayerHP);
      if (newPlayerHP <= 0) setGameState('defeat');
    }
  };

  const currentQuestion = BOSS_QUESTIONS[qIdx % BOSS_QUESTIONS.length];
  const allOptions = [...currentQuestion.wrong, currentQuestion.a].sort(() => Math.random() - 0.5);

  const timerColor = timer > 30 ? 'text-white' : timer > 10 ? 'text-yellow-400' : 'text-red-500';

  return (
    <div className="min-h-screen bg-[#050505] lg:ml-64 relative overflow-hidden flex flex-col items-center justify-center p-4">
      <div className="absolute inset-0 bg-gradient-to-t from-red-950/30 via-transparent to-transparent" />
      <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(239,68,68,0.03) 0%, transparent 70%)' }} />

      <AnimatePresence mode="wait">

        {/* INTRO */}
        {gameState === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="text-center z-10 max-w-lg"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="mb-8"
            >
              <Skull className="mx-auto text-red-900/60" size={120} />
            </motion.div>
            <p className="text-red-500 font-bold uppercase tracking-[0.5em] text-xs mb-4">Knowledge Arena</p>
            <h1 className="text-6xl font-black text-white italic uppercase tracking-tighter mb-4 leading-none">The Guardian</h1>
            <p className="text-gray-500 mb-12 max-w-sm mx-auto">Answer questions correctly to deal damage. Wrong answers hurt you. Defeat the boss before time runs out.</p>
            <button
              onClick={() => setGameState('active')}
              className="bg-red-600 text-white px-12 py-4 rounded-2xl font-black uppercase text-xl hover:bg-red-500 transition-all shadow-[0_0_60px_-10px_rgba(220,38,38,0.6)] hover:shadow-[0_0_80px_-10px_rgba(220,38,38,0.8)]"
            >
              Enter Arena
            </button>
          </motion.div>
        )}

        {/* ACTIVE */}
        {gameState === 'active' && (
          <motion.div key="active" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-2xl z-10 flex flex-col gap-8">
            {/* HUD */}
            <div className="flex justify-between items-center gap-4">
              <div className="flex-1">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-white uppercase italic">You</span>
                  <span className="text-emerald-400">{playerHealth}%</span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
                  <motion.div animate={{ width: `${playerHealth}%` }} className="h-full bg-emerald-500" style={{ boxShadow: '0 0 10px rgba(16,185,129,0.5)' }} />
                </div>
              </div>

              <div className={`text-center px-4 ${timerColor}`}>
                <div className="text-3xl font-black font-mono">{timer}</div>
                <div className="text-[9px] uppercase tracking-widest opacity-60">sec</div>
              </div>

              <div className="flex-1">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-red-500">{bossHealth}%</span>
                  <span className="text-red-500 uppercase italic">Boss</span>
                </div>
                <div className="h-3 bg-white/5 rounded-full overflow-hidden border border-red-900/50">
                  <motion.div animate={{ width: `${bossHealth}%` }} className="h-full bg-red-600" style={{ boxShadow: '0 0 10px rgba(220,38,38,0.5)' }} />
                </div>
              </div>
            </div>

            {/* Boss */}
            <div className="relative bg-red-950/20 rounded-[40px] border border-red-900/20 p-12 flex items-center justify-center">
              <motion.div
                animate={{ y: [0, -10, 0], rotate: [0, 2, -2, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
              >
                <Skull size={120} className="text-red-900/50" />
              </motion.div>
              <motion.div
                animate={shake ? { x: [-8, 8, -8, 8, 0] } : {}}
                className="absolute inset-0 rounded-[40px] bg-red-600/5"
              />
            </div>

            {/* Question */}
            <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
              <p className="text-[10px] text-primary font-black uppercase tracking-widest mb-2">Strike with knowledge</p>
              <h3 className="text-xl font-bold text-white">{currentQuestion.q}</h3>
            </div>

            {/* Answer Buttons */}
            <div className="grid grid-cols-2 gap-3">
              {allOptions.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className="bg-white/5 hover:bg-white/10 active:scale-95 text-white py-4 px-6 rounded-2xl font-bold transition-all border border-white/10 hover:border-white/20 text-sm text-left"
                >
                  {opt}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* VICTORY */}
        {gameState === 'victory' && (
          <motion.div key="victory" initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center z-10">
            <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
              <Zap className="text-yellow-400 mx-auto mb-6" size={100} fill="currentColor" style={{ filter: 'drop-shadow(0 0 30px rgba(250,204,21,0.6))' }} />
            </motion.div>
            <h1 className="text-6xl font-black text-white italic uppercase tracking-tighter mb-4 leading-none">Victory!</h1>
            <p className="text-emerald-400 font-black uppercase tracking-[0.3em] mb-12 text-sm">The Guardian is Defeated</p>
            <div className="bg-white/5 p-6 rounded-3xl mb-12 inline-block border border-white/10">
              <p className="text-gray-400 text-xs font-bold uppercase mb-2 tracking-widest">Rewards</p>
              <div className="text-2xl font-black text-white">+500 XP & ⚔️ Boss Slayer</div>
            </div>
            <br />
            <button
              onClick={() => navigate('/')}
              className="bg-white text-dark px-12 py-4 rounded-2xl font-black uppercase text-xl hover:scale-105 transition-all"
            >
              Claim Rewards
            </button>
          </motion.div>
        )}

        {/* DEFEAT */}
        {gameState === 'defeat' && (
          <motion.div key="defeat" initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-center z-10">
            <Skull className="text-red-900 mx-auto mb-6" size={100} />
            <h1 className="text-6xl font-black text-red-600 italic uppercase tracking-tighter mb-4">Defeated</h1>
            <p className="text-gray-400 font-bold mb-12">The Guardian stands victorious. Study more and try again.</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-red-600 hover:bg-red-500 text-white px-12 py-4 rounded-2xl font-black uppercase text-xl hover:scale-105 transition-all"
            >
              Try Again
            </button>
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
};
