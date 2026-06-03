import React from 'react';
import { motion } from 'framer-motion';
import { Flame, Zap, Award, Target, ChevronRight, Sword } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';

export const Dashboard = () => {
  const { user } = useStore();

  const stats = [
    { label: 'Total XP', value: user.xp.toLocaleString(), icon: Zap, color: 'text-yellow-400' },
    { label: 'Day Streak', value: user.streak, icon: Flame, color: 'text-orange-500' },
    { label: 'Global Rank', value: `#${user.rank}`, icon: Target, color: 'text-emerald-400' },
    { label: 'Badges', value: user.badges.length, icon: Award, color: 'text-purple-400' },
  ];

  return (
    <div className="p-4 lg:p-8 lg:ml-64 pb-24">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back, {user.name}</h1>
        <p className="text-gray-400 font-medium">Ready to continue your learning quest?</p>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-surface border border-white/5 p-5 rounded-2xl"
          >
            <stat.icon className={`${stat.color} mb-3`} size={24} />
            <p className="text-sm text-gray-400">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Active Challenges</h2>
            <Link to="/library" className="text-primary text-sm font-bold flex items-center gap-1">
              View All <ChevronRight size={16} />
            </Link>
          </div>

          <div className="bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20 p-6 rounded-3xl relative overflow-hidden group">
            <div className="relative z-10">
              <span className="bg-primary text-white text-[10px] font-black uppercase px-2 py-1 rounded-md tracking-wider">High Stakes</span>
              <h3 className="text-2xl font-black text-white mt-3 mb-2 italic uppercase">Boss Battle: Neural Networks</h3>
              <p className="text-gray-300 text-sm max-w-sm mb-6">Defeat the Knowledge Guardian by answering 10 questions in under 2 minutes.</p>
              <Link to="/boss-battle" className="bg-white text-dark px-6 py-2.5 rounded-full font-bold text-sm transition-transform hover:scale-105 inline-block">
                Enter Arena
              </Link>
            </div>
            <Sword className="absolute -right-4 -bottom-4 text-white/5 group-hover:text-white/10 transition-colors" size={180} />
          </div>

          <div className="grid gap-4">
            {[1, 2].map((i) => (
              <div key={i} className="bg-surface border border-white/5 p-4 rounded-2xl flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary">
                  <Target size={24} />
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-bold">Review: Quantum Physics Intro</h4>
                  <div className="w-full h-1.5 bg-white/5 rounded-full mt-2">
                    <div className="w-3/4 h-full bg-secondary rounded-full" />
                  </div>
                </div>
                <button className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm font-bold transition-colors">
                  Resume
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold text-white">Level Progress</h2>
          <div className="bg-surface border border-white/5 p-6 rounded-2xl text-center">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 128 128">
                <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                <circle cx="64" cy="64" r="60" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="377" strokeDashoffset="113" className="text-primary" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-white">{user.level}</span>
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Level</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-6">750 XP to Level {user.level + 1}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {user.badges.slice(0, 3).map(badge => (
                <div key={badge.id} title={badge.name} className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-xl">
                  {badge.icon}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
