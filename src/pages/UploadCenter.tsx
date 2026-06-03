import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, CheckCircle, Loader, X, Zap } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import { StudyFile } from '../types';

export const UploadCenter = () => {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<{ name: string; size: string; status: 'processing' | 'ready' | 'idle' }[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { addFile, addXP, unlockBadge } = useStore();
  const navigate = useNavigate();

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    processFiles(droppedFiles);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(Array.from(e.target.files));
    }
  };

  const processFiles = (rawFiles: File[]) => {
    rawFiles.forEach((file) => {
      const ext = file.name.split('.').pop()?.toLowerCase() as any;
      const allowed = ['pdf', 'docx', 'pptx', 'txt'];
      if (!allowed.includes(ext)) return;

      const entry = { name: file.name, size: `${(file.size / 1024).toFixed(1)} KB`, status: 'processing' as const };
      setFiles(prev => [entry, ...prev]);

      setTimeout(() => {
        setFiles(prev => prev.map(f => f.name === file.name ? { ...f, status: 'ready' } : f));
        const newFile: StudyFile = {
          id: `file-${Date.now()}`,
          name: file.name,
          type: ext,
          uploadDate: new Date().toLocaleDateString(),
          status: 'ready',
          questions: [],
          flashcards: [],
        };
        addFile(newFile);
        addXP(100);
        unlockBadge('1');
      }, 2500);
    });
  };

  return (
    <div className="p-4 lg:p-8 lg:ml-64 max-w-4xl mx-auto pb-24">
      <header className="mb-10">
        <h1 className="text-3xl font-black text-white italic uppercase mb-2">Forge Center</h1>
        <p className="text-gray-400">Upload your study materials and our AI will forge them into interactive quests.</p>
      </header>

      {/* Drop Zone */}
      <motion.div
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        animate={{ borderColor: dragging ? '#6366f1' : 'rgba(255,255,255,0.05)' }}
        className="border-2 border-dashed rounded-3xl p-16 text-center cursor-pointer transition-all mb-8 bg-surface/50"
        onClick={() => fileInputRef.current?.click()}
      >
        <input ref={fileInputRef} type="file" className="hidden" multiple accept=".pdf,.docx,.pptx,.txt" onChange={handleFileInput} />
        <motion.div animate={{ scale: dragging ? 1.1 : 1 }} className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Upload className="text-primary" size={36} />
        </motion.div>
        <h3 className="text-xl font-bold text-white mb-2">Drop files to forge</h3>
        <p className="text-gray-500 mb-4">or click to browse your device</p>
        <div className="flex justify-center gap-3 flex-wrap">
          {['PDF', 'DOCX', 'PPTX', 'TXT'].map(type => (
            <span key={type} className="bg-white/5 text-gray-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">{type}</span>
          ))}
        </div>
      </motion.div>

      {/* Reward Banner */}
      <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 p-4 rounded-2xl flex items-center gap-4 mb-8">
        <Zap className="text-yellow-400 shrink-0" size={24} fill="currentColor" />
        <div>
          <p className="text-white font-bold text-sm">Earn +100 XP per upload</p>
          <p className="text-gray-400 text-xs">Upload your first document to unlock the "First Discovery" badge</p>
        </div>
      </div>

      {/* File List */}
      <AnimatePresence>
        {files.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-gray-500 font-bold uppercase text-xs tracking-widest mb-4">Processing Queue</h3>
            {files.map((file, i) => (
              <motion.div
                key={file.name + i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="bg-surface border border-white/5 p-4 rounded-2xl flex items-center gap-4"
              >
                <div className="p-3 bg-white/5 rounded-xl">
                  <FileText className="text-primary" size={20} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-bold truncate">{file.name}</p>
                  <p className="text-gray-500 text-xs">{file.size}</p>
                </div>
                <div className="shrink-0">
                  {file.status === 'processing' ? (
                    <div className="flex items-center gap-2 text-yellow-400 text-xs font-bold">
                      <Loader size={14} className="animate-spin" /> Forging...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold">
                      <CheckCircle size={14} /> Ready
                    </div>
                  )}
                </div>
              </motion.div>
            ))}

            {files.some(f => f.status === 'ready') && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={() => navigate('/library')}
                className="w-full bg-primary hover:bg-primary/80 text-white py-4 rounded-2xl font-bold transition-all mt-4"
              >
                View in Library →
              </motion.button>
            )}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
