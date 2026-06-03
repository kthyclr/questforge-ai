import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Clock, Target, BrainCircuit, Activity, Calendar, Award } from 'lucide-react';
import { useStore } from '../store/useStore';

export const Analytics = () => {
  const { user } = useStore();

  const metrics = [
    { label: 'Avg. Accuracy', value: '88%', icon: Target, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { label: 'Study Volume', value: '14.2k', icon: Activity, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Focus Time', value: '28h', icon: Clock, color: 'text-orange-400', bg: 'bg-orange-500/10' },
    { label: 'Quizzes Done', value: '47', icon: BrainCircuit, color: 'text-secondary', bg: 'bg-secondary/10' },
  ];

  const weeklyXP = [320, 580, 420, 750, 610, 840, 920];
  const maxXP = Math.max(...weeklyXP);

  const subjects = [
    { label: 'Computer Science', value: 92, color: 'from-emerald-500 to-emerald-400' },
    { label: 'Physics', value: 65, color: 'from-primary to-indigo-400' },
    { label: 'Mathematics', value: 48, color: 'from-accent to-rose-400' },
    { label: 'History', value: 77, color: 'from-orange-500 to-amber-400' },
  ];

  const recentActivity = [
    { action: 'Completed Neural Networks Quiz', xp: '+150 XP', time: '2h ago', icon: '🧠' },
    { action: 'Mastered 12 Flashcards', xp: '+60 XP', time: '5h ago', icon: '⚡' },
    { action: 'Boss Battle Victory', xp: '+500 XP', time: 'Yesterday', icon: '⚔️' },
    { action: 'Uploaded Physics Notes', xp: '+100 XP', time: '2d ago', icon: '📄' },
  ];

  return (
    <div className="p-4 lg:p-8 lg:ml-64 pb-24">
      <div className="mb-10">
        <h1 className="text-3xl font-black text-white italic uppercase tracking-tight">Learning Intelligence</h1>
        <p className="text-gray-400">Deep insights into your study patterns and progress.</p>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={`${m.bg} border border-white/5 p-6 rounded-2xl`}
          >
            <m.icon className={`${m.color} mb-4`} size={24} />
            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">{m.label}</p>
            <p className="text-3xl font-black text-white">{m.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        {/* XP Chart */}
        <div className="bg-surface border border-white/5 p-8 rounded-3xl">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-white font-bold flex items-center gap-2">
              <TrendingUp size={20} className="text-primary" /> XP Momentum
            </h3>
            <span className="text-[10px] bg-white/5 text-gray-400 px-2 py-1 rounded uppercase font-bold tracking-widest">Last 7 Days</span>
          </div>
          <div className="flex items-end justify-between gap-2 h-48">
            {weeklyXP.map((xp, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <span className="text-[9px] text-gray-600 font-bold">{xp}</span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(xp / maxXP) * 100}%` }}
                  transition={{ delay: i * 0.1, type: 'spring' }}
                  className="w-full bg-gradient-to-t from-primary/30 to-primary rounded-t-lg min-h-[4px]"
                />
                <span className="text-[9px] text-gray-600 font-bold">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Subject Mastery */}
        <div className="bg-surface border border-white/5 p-8 rounded-3xl">
          <h3 className="text-white font-bold mb-8 italic uppercase tracking-widest text-sm">Subject Mastery</h3>
          <div className="space-y-6">
            {subjects.map((s) => (
              <div key={s.label}>
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span className="text-gray-300 uppercase tracking-wider">{s.label}</span>
                  <span className="text-white">{s.value}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${s.value}%` }}
                    transition={{ delay: 0.2, type: 'spring' }}
                    className={`h-full bg-gradient-to-r ${s.color} rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-surface border border-white/5 p-8 rounded-3xl">
        <h3 className="text-white font-bold mb-6 flex items-center gap-2">
          <Calendar size={20} className="text-secondary" /> Recent Activity
        </h3>
        <div className="space-y-4">
          {recentActivity.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl"
            >
              <span className="text-2xl">{item.icon}</span>
              <div className="flex-1">
                <p className="text-white font-bold text-sm">{item.action}</p>
                <p className="text-gray-500 text-xs">{item.time}</p>
              </div>
              <span className="text-primary font-black text-sm">{item.xp}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
