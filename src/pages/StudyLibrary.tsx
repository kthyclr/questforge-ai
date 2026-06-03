import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Play, Zap, Brain, Trash2, Clock } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';

export const StudyLibrary = () => {
  const { library } = useStore();

  return (
    <div className="p-4 lg:p-8 lg:ml-64 pb-24">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-3xl font-black text-white mb-2 italic uppercase">Study Library</h1>
          <p className="text-gray-400">Your collection of forged knowledge artifacts.</p>
        </div>
        <Link to="/upload" className="bg-primary hover:bg-primary/80 text-white px-6 py-2.5 rounded-xl font-bold transition-all flex items-center gap-2">
          New Upload
        </Link>
      </div>

      {library.length === 0 ? (
        <div className="bg-surface border border-white/5 rounded-3xl p-20 text-center">
          <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-600">
            <FileText size={40} />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Library Empty</h3>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto">Upload documents to start generating interactive quizzes and flashcards.</p>
          <Link to="/upload" className="text-primary font-bold hover:underline">Start Forge Process →</Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {library.map((file, i) => (
            <motion.div
              key={file.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-surface border border-white/5 rounded-2xl overflow-hidden hover:border-primary/30 transition-all group"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-white/5 rounded-xl text-primary">
                    <FileText size={24} />
                  </div>
                  <button className="text-gray-600 hover:text-accent transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
                <h3 className="text-lg font-bold text-white truncate mb-1">{file.name}</h3>
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-6">
                  <span className="flex items-center gap-1"><Clock size={12} /> {file.uploadDate}</span>
                  <span className="uppercase font-bold text-primary">{file.type}</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to={`/quiz/${file.id}`}
                    className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white py-3 rounded-xl font-bold transition-all"
                  >
                    <Play size={16} className="text-emerald-400" /> Quiz
                  </Link>
                  <Link
                    to={`/flashcards/${file.id}`}
                    className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white py-3 rounded-xl font-bold transition-all"
                  >
                    <Brain size={16} className="text-secondary" /> Cards
                  </Link>
                </div>
              </div>
              <div className="bg-white/5 px-6 py-3 flex justify-between items-center">
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Status</span>
                <span className={`text-[10px] font-black uppercase flex items-center gap-1 ${file.status === 'ready' ? 'text-emerald-400' : 'text-yellow-500'}`}>
                  <Zap size={10} fill="currentColor" /> {file.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
