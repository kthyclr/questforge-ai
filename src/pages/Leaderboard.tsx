import React from 'react';
import { motion } from 'framer-motion';
import { Crown, Flame, Zap } from 'lucide-react';
import { useStore } from '../store/useStore';

const EXTENDED_LEADERBOARD = [
  { id: 'e1', name: 'Jordan Kim', xp: 8400, level: 28, streak: 14 },
  { id: 'e2', name: 'Priya Nair', xp: 7900, level: 26, streak: 9 },
  { id: 'e3', name: 'Luca Ferrari', xp: 7200, level: 24, streak: 21 },
  { id: 'e4', name: 'Amara Osei', xp: 6800, level: 23, streak: 6 },
  { id: 'e5', name: 'Yuki Tanaka', xp: 6100, level: 21, streak: 12 },
];

export const Leaderboard = () => {
  const { leaderboard, user } = useStore();

  return (
    <div className="p-4 lg:p-8 lg:ml-64 max-w-4xl mx-auto pb-24">
      <header className="mb-12 text-center">
        <h1 className="text-4xl font-black text-white italic uppercase mb-2">Hall of Legends</h1>
        <p className="text-gray-400">Competing against the top scholars worldwide.</p>
      </header>

      {/* Top 3 Podium */}
      <div className="grid grid-cols-3 gap-4 mb-12 items-end">
        {/* Rank 2 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center"
        >
          <div className="relative inline-block mb-4">
            <img src={leaderboard[1]?.avatar} className="w-20 h-20 rounded-2xl border-2 border-slate-400" alt="avatar" />
            <div className="absolute -top-2 -right-2 bg-slate-400 text-dark w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm">2</div>
          </div>
          <h3 className="text-white font-bold truncate text-sm">{leaderboard[1]?.name}</h3>
          <p className="text-primary font-black text-sm">{leaderboard[1]?.xp?.toLocaleString()} XP</p>
        </motion.div>

        {/* Rank 1 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <Crown className="text-yellow-400 mx-auto mb-2" size={32} fill="currentColor" />
          <div className="relative inline-block mb-4">
            <img src={leaderboard[0]?.avatar} className="w-28 h-28 rounded-3xl border-4 border-yellow-400" alt="avatar" />
            <div className="absolute -top-2 -right-2 bg-yellow-400 text-dark w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl">1</div>
          </div>
          <h3 className="text-white font-black text-lg truncate">{leaderboard[0]?.name}</h3>
          <p className="text-yellow-400 font-black">{leaderboard[0]?.xp?.toLocaleString()} XP</p>
        </motion.div>

        {/* Rank 3 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center"
        >
          <div className="relative inline-block mb-4">
            <img src={leaderboard[2]?.avatar} className="w-20 h-20 rounded-2xl border-2 border-orange-500" alt="avatar" />
            <div className="absolute -top-2 -right-2 bg-orange-500 text-dark w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm">3</div>
          </div>
          <h3 className="text-white font-bold truncate text-sm">{leaderboard[2]?.name}</h3>
          <p className="text-primary font-black text-sm">{leaderboard[2]?.xp?.toLocaleString()} XP</p>
        </motion.div>
      </div>

      {/* Your Ranking */}
      <div className="bg-primary/20 border border-primary/30 p-5 rounded-2xl flex items-center gap-4 mb-6">
        <span className="font-black text-primary text-xl w-8 shrink-0">#{user.rank}</span>
        <img src={user.avatar} className="w-12 h-12 rounded-xl" alt="you" />
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-bold">You ({user.name})</h4>
          <p className="text-xs text-primary font-bold uppercase tracking-wider">Level {user.level} Student</p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-white font-black">{user.xp.toLocaleString()} XP</p>
          <div className="flex items-center gap-1 justify-end text-orange-400 text-xs font-bold">
            <Flame size={10} /> {user.streak} day streak
          </div>
        </div>
      </div>

      {/* Extended List */}
      <h3 className="text-gray-500 font-bold uppercase text-xs tracking-widest px-2 mb-4">Ranks 4 – 8</h3>
      <div className="space-y-3">
        {EXTENDED_LEADERBOARD.map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-surface border border-white/5 p-4 rounded-2xl flex items-center gap-4 hover:border-white/10 transition-all"
          >
            <span className="font-bold text-gray-500 w-6 text-center shrink-0">{i + 4}</span>
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-white font-black">
              {entry.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-white font-bold truncate">{entry.name}</h4>
              <p className="text-xs text-gray-500">Level {entry.level}</p>
            </div>
            <div className="text-right shrink-0">
              <div className="flex items-center gap-1 text-primary font-bold text-sm">
                <Zap size={12} fill="currentColor" /> {entry.xp.toLocaleString()}
              </div>
              <div className="flex items-center gap-1 text-orange-400 text-xs">
                <Flame size={10} /> {entry.streak}d
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
