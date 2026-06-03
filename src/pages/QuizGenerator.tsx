import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight, Trophy } from 'lucide-react';
import { useStore } from '../store/useStore';

const MOCK_QUESTIONS = [
  {
    id: 'q1',
    question: "What is the primary function of a Convolutional Layer in a neural network?",
    options: ["Data Compression", "Feature Extraction", "Linear Regression", "Data Sorting"],
    answer: "Feature Extraction",
    explanation: "Convolutional layers use learned filters to detect spatial patterns like edges, textures, and shapes in input data."
  },
  {
    id: 'q2',
    question: "Backpropagation is used to calculate gradients during neural network training.",
    options: ["True", "False"],
    answer: "True",
    explanation: "Backpropagation computes the gradient of the loss function with respect to each weight, enabling gradient descent optimization."
  },
  {
    id: 'q3',
    question: "Which activation function is most commonly used in hidden layers of modern deep neural networks?",
    options: ["Sigmoid", "Tanh", "ReLU", "Softmax"],
    answer: "ReLU",
    explanation: "ReLU (Rectified Linear Unit) is preferred because it mitigates the vanishing gradient problem and is computationally efficient."
  },
  {
    id: 'q4',
    question: "What does 'overfitting' mean in machine learning?",
    options: [
      "The model performs well on training and test data",
      "The model performs well on training data but poorly on new data",
      "The model is too simple to capture patterns",
      "The model has too few parameters"
    ],
    answer: "The model performs well on training data but poorly on new data",
    explanation: "Overfitting occurs when a model memorizes training data including noise, losing the ability to generalize."
  },
  {
    id: 'q5',
    question: "Which technique is used to prevent overfitting by randomly disabling neurons during training?",
    options: ["Batch Normalization", "Dropout", "Weight Decay", "Early Stopping"],
    answer: "Dropout",
    explanation: "Dropout randomly sets a fraction of neurons to zero during each training step, forcing the network to learn more robust features."
  }
];

export const QuizGenerator = () => {
  const { fileId } = useParams();
  const navigate = useNavigate();
  const { addXP } = useStore();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleAnswer = (option: string) => {
    if (selected) return;
    setSelected(option);
    const correct = option === MOCK_QUESTIONS[currentIdx].answer;
    setIsCorrect(correct);
    if (correct) setScore(prev => prev + 1);
  };

  const nextQuestion = () => {
    if (currentIdx < MOCK_QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelected(null);
      setIsCorrect(null);
    } else {
      setFinished(true);
      addXP(score * 50);
    }
  };

  if (finished) {
    return (
      <div className="p-4 lg:ml-64 min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-surface p-12 rounded-3xl text-center max-w-md w-full border border-white/5"
        >
          <Trophy className="text-yellow-400 mx-auto mb-6" size={80} />
          <h2 className="text-3xl font-black text-white mb-2 italic">QUEST COMPLETE!</h2>
          <p className="text-gray-400 mb-8">You mastered the material and earned rewards.</p>
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white/5 p-4 rounded-2xl">
              <p className="text-xs text-gray-500 uppercase font-bold">Accuracy</p>
              <p className="text-2xl font-black text-white">{Math.round((score / MOCK_QUESTIONS.length) * 100)}%</p>
            </div>
            <div className="bg-white/5 p-4 rounded-2xl">
              <p className="text-xs text-gray-500 uppercase font-bold">XP Earned</p>
              <p className="text-2xl font-black text-primary">+{score * 50}</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/library')}
            className="w-full bg-primary py-4 rounded-2xl font-bold text-white hover:bg-primary/80 transition-all"
          >
            Return to Library
          </button>
        </motion.div>
      </div>
    );
  }

  const question = MOCK_QUESTIONS[currentIdx];
  const progress = ((currentIdx) / MOCK_QUESTIONS.length) * 100;

  return (
    <div className="p-4 lg:ml-64 min-h-screen flex flex-col items-center justify-center pb-24">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">
            <span>Question {currentIdx + 1} of {MOCK_QUESTIONS.length}</span>
            <span>Score: {score}</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              animate={{ width: `${progress}%` }}
              className="h-full bg-primary rounded-full"
            />
          </div>
        </div>

        <div className="mb-8">
          <p className="text-primary font-black uppercase text-xs tracking-widest mb-3">Neural Networks Quiz</p>
          <h2 className="text-2xl font-bold text-white leading-tight">{question.question}</h2>
        </div>

        <div className="space-y-3 mb-8">
          {question.options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleAnswer(opt)}
              disabled={!!selected}
              className={`w-full text-left p-5 rounded-2xl border-2 transition-all font-medium flex justify-between items-center ${
                selected === opt
                  ? opt === question.answer
                    ? 'border-emerald-500 bg-emerald-500/10 text-white'
                    : 'border-accent bg-accent/10 text-white'
                  : selected && opt === question.answer
                  ? 'border-emerald-500 bg-emerald-500/10 text-white'
                  : 'border-white/5 bg-surface hover:border-white/20 text-gray-300'
              }`}
            >
              {opt}
              {selected === opt && (
                opt === question.answer
                  ? <CheckCircle2 size={20} className="text-emerald-400 shrink-0" />
                  : <XCircle size={20} className="text-accent shrink-0" />
              )}
              {selected && selected !== opt && opt === question.answer && (
                <CheckCircle2 size={20} className="text-emerald-400 shrink-0" />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className={`p-4 rounded-2xl text-sm border-l-4 ${isCorrect ? 'bg-emerald-500/10 border-emerald-500' : 'bg-accent/10 border-accent'}`}>
                <span className="font-bold text-white block mb-1">
                  {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
                </span>
                <span className="text-gray-400">{question.explanation}</span>
              </div>
              <button
                onClick={nextQuestion}
                className="w-full bg-white text-dark py-4 rounded-2xl font-black uppercase flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform"
              >
                {currentIdx === MOCK_QUESTIONS.length - 1 ? 'Finish Quest' : 'Next Question'}
                <ArrowRight size={20} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
