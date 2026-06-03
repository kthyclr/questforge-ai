import React from 'react';
import { useStore } from '../store/useStore';
import { Settings, Share2, Shield, Calendar, Zap, Flame, Target } from 'lucide-react';

export const Profile = () => {
  const { user } = useStore();

  const xpForNextLevel = (user.level * user.level) * 100;
  const xpProgress = Math.min((user.xp / xpForNextLevel) * 100, 100);

  return (
    <div className="p-4 lg:p-8 lg:ml-64 max-w-5xl mx-auto pb-24">
      {/* Banner + Avatar */}
      <div className="bg-surface rounded-3xl border border-white/5 overflow-hidden mb-8">
        <div className="h-40 bg-gradient-to-r from-primary via-secondary to-accent relative">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          <button className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full backdrop-blur-md transition-all">
            <Settings size={20} />
          </button>
        </div>
        <div className="px-8 pb-8">
          <div className="relative -mt-16 mb-6">
            <img src={user.avatar} className="w-32 h-32 rounded-[40px] border-8 border-dark shadow-2xl bg-surface" alt="avatar" />
            <div className="absolute bottom-2 left-24 bg-emerald-500 w-5 h-5 rounded-full border-4 border-dark" />
          </div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl font-black text-white mb-1 uppercase italic">{user.name}</h1>
              <p className="text-gray-400 font-medium">QuestForge Adventurer • Joined March 2024</p>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1 text-yellow-400 text-sm font-bold">
                  <Zap size={14} fill="currentColor" /> {user.xp.toLocaleString()} XP
                </div>
                <div className="flex items-center gap-1 text-orange-400 text-sm font-bold">
                  <Flame size={14} /> {user.streak} Day Streak
                </div>
                <div className="flex items-center gap-1 text-emerald-400 text-sm font-bold">
                  <Target size={14} /> Rank #{user.rank}
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="bg-white text-dark px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform">
                <Share2 size={18} /> Share Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          {/* Level Progress */}
          <div className="bg-surface border border-white/5 p-6 rounded-2xl">
            <h3 className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-6">Level Progress</h3>
            <div className="text-center mb-4">
              <span className="text-5xl font-black text-white">{user.level}</span>
              <p className="text-gray-500 text-sm mt-1">Current Level</p>
            </div>
            <div className="h-2 bg-white/5 rounded-full overflow-hidden mb-2">
              <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" style={{ width: `${xpProgress}%` }} />
            </div>
            <div className="flex justify-between text-xs text-gray-500 font-bold">
              <span>{user.xp.toLocaleString()} XP</span>
              <span>Lvl {user.level + 1}</span>
            </div>
          </div>

          {/* Attributes */}
          <div className="bg-surface border border-white/5 p-6 rounded-2xl">
            <h3 className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-6">Attributes</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 flex items-center gap-2 text-sm"><Shield size={16} className="text-primary" /> Intelligence</span>
                <span className="text-white font-bold">LVL {user.level}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 flex items-center gap-2 text-sm"><Calendar size={16} className="text-orange-500" /> Focus Streak</span>
                <span className="text-white font-bold">{user.streak} Days</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400 flex items-center gap-2 text-sm"><Target size={16} className="text-emerald-400" /> Global Rank</span>
                <span className="text-white font-bold">#{user.rank}</span>
              </div>
            </div>
          </div>

          {/* Active Quests */}
          <div className="bg-surface border border-white/5 p-6 rounded-2xl">
            <h3 className="text-gray-500 font-bold uppercase text-[10px] tracking-widest mb-6">Active Quests</h3>
            <div className="space-y-3">
              {['Finish Linear Algebra Quiz', 'Unlock "Boss Slayer" Badge', 'Maintain 7-day streak'].map(quest => (
                <div key={quest} className="p-3 bg-white/5 rounded-xl text-xs text-gray-300 flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  {quest}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Badges */}
        <div className="md:col-span-2">
          <h3 className="text-xl font-bold text-white mb-6 uppercase italic">Achievement Vault</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {user.badges.map(badge => (
              <div key={badge.id} className="bg-surface border border-white/5 p-6 rounded-3xl text-center hover:border-primary/50 transition-all group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{badge.icon}</div>
                <h4 className="text-white font-black text-xs uppercase mb-1 tracking-tight">{badge.name}</h4>
                <p className="text-[10px] text-gray-500 leading-tight">{badge.description}</p>
                {badge.unlockedAt && (
                  <p className="text-[9px] text-primary/60 mt-2">{new Date(badge.unlockedAt).toLocaleDateString()}</p>
                )}
              </div>
            ))}
            {[...Array(Math.max(0, 6 - user.badges.length))].map((_, i) => (
              <div key={i} className="bg-white/5 border border-dashed border-white/10 p-6 rounded-3xl flex flex-col items-center justify-center grayscale opacity-30 aspect-square">
                <Shield size={28} />
                <p className="text-[9px] text-gray-500 mt-2 uppercase font-bold tracking-wider">Locked</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
