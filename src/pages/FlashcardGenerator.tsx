import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCw, ChevronLeft, ChevronRight, Check, X, Brain } from 'lucide-react';
import { useStore } from '../store/useStore';

const MOCK_CARDS = [
  {
    front: "What is Gradient Descent?",
    back: "An iterative optimization algorithm used to minimize a cost function by moving in the direction of the steepest descent as defined by the negative of the gradient."
  },
  {
    front: "Overfitting",
    back: "When a model learns the training data too well, including its noise and random fluctuations, leading to poor generalization performance on new, unseen data."
  },
  {
    front: "Learning Rate",
    back: "A hyperparameter in optimization algorithms that determines the step size at each iteration while moving toward a minimum of the loss function."
  },
  {
    front: "Backpropagation",
    back: "An algorithm for training neural networks that calculates gradients of the loss function with respect to each weight by applying the chain rule of calculus backwards through the network."
  },
  {
    front: "Batch Normalization",
    back: "A technique to normalize the inputs of each layer so that they have mean output activation of zero and standard deviation of one, speeding up training and improving stability."
  },
  {
    front: "Dropout",
    back: "A regularization technique where randomly selected neurons are ignored during training, reducing overfitting by preventing neurons from co-adapting too much."
  }
];

export const FlashcardGenerator = () => {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [results, setResults] = useState<('easy' | 'hard')[]>([]);
  const { addXP } = useStore();

  const handleResult = (result: 'easy' | 'hard') => {
    const newResults = [...results, result];
    setResults(newResults);
    if (result === 'easy') addXP(10);

    if (idx < MOCK_CARDS.length - 1) {
      setIdx(i => i + 1);
      setFlipped(false);
    }
  };

  const easyCount = results.filter(r => r === 'easy').length;

  return (
    <div className="p-4 lg:ml-64 min-h-screen flex flex-col items-center justify-center pb-24">
      <div className="w-full max-w-xl">
        <div className="mb-10 text-center">
          <h1 className="text-3xl font-black text-white italic uppercase mb-2 tracking-tight">Flashcard Mastery</h1>
          <p className="text-gray-500">Card {idx + 1} of {MOCK_CARDS.length} • {easyCount} mastered</p>
        </div>

        {/* Progress Dots */}
        <div className="flex justify-center gap-2 mb-8">
          {MOCK_CARDS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i < idx
                  ? results[i] === 'easy' ? 'bg-emerald-500 w-6' : 'bg-accent w-6'
                  : i === idx ? 'bg-primary w-8' : 'bg-white/10 w-6'
              }`}
            />
          ))}
        </div>

        {/* Card */}
        <div
          className="w-full aspect-[4/3] relative cursor-pointer"
          style={{ perspective: '1000px' }}
          onClick={() => setFlipped(!flipped)}
        >
          <motion.div
            className="w-full h-full relative"
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Front */}
            <div
              className="absolute inset-0 bg-surface border border-white/10 rounded-[32px] p-12 flex flex-col items-center justify-center text-center shadow-2xl"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <Brain className="text-primary/30 mb-4" size={32} />
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-4">Prompt</span>
              <h2 className="text-2xl font-bold text-white">{MOCK_CARDS[idx].front}</h2>
              <div className="mt-auto text-gray-600 flex items-center gap-2 text-sm pt-8">
                <RotateCw size={14} /> Tap to reveal answer
              </div>
            </div>

            {/* Back */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-[32px] p-12 flex flex-col items-center justify-center text-center shadow-2xl"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <span className="text-[10px] font-black text-white/50 uppercase tracking-[0.2em] mb-4">Answer</span>
              <p className="text-lg text-white font-medium leading-relaxed">{MOCK_CARDS[idx].back}</p>
            </div>
          </motion.div>
        </div>

        {/* Controls */}
        <div className="mt-12 flex items-center justify-between gap-6">
          <button
            disabled={idx === 0}
            onClick={() => { setIdx(i => i - 1); setFlipped(false); }}
            className="p-4 bg-white/5 rounded-full text-white disabled:opacity-20 hover:bg-white/10 transition-colors"
          >
            <ChevronLeft size={32} />
          </button>

          <AnimatePresence>
            {flipped && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-4 flex-1"
              >
                <button
                  onClick={() => handleResult('hard')}
                  className="flex-1 bg-accent/20 hover:bg-accent/30 text-accent py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
                >
                  <X size={20} /> Hard
                </button>
                <button
                  onClick={() => handleResult('easy')}
                  className="flex-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
                >
                  <Check size={20} /> Easy
                </button>
              </motion.div>
            )}
            {!flipped && <div className="flex-1" />}
          </AnimatePresence>

          <button
            disabled={idx === MOCK_CARDS.length - 1}
            onClick={() => { setIdx(i => i + 1); setFlipped(false); }}
            className="p-4 bg-white/5 rounded-full text-white disabled:opacity-20 hover:bg-white/10 transition-colors"
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </div>
    </div>
  );
};
