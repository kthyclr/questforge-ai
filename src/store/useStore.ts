import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, StudyFile, Badge } from '../types';

interface QuestForgeState {
  user: User;
  library: StudyFile[];
  leaderboard: any[];
  addXP: (amount: number) => void;
  addFile: (file: StudyFile) => void;
  updateFileStatus: (id: string, status: 'ready') => void;
  unlockBadge: (badgeId: string) => void;
}

const INITIAL_BADGES: Badge[] = [
  { id: '1', name: 'First Discovery', icon: '🌟', description: 'Upload your first document' },
  { id: '2', name: 'Scholar', icon: '📚', description: 'Complete 5 study sessions' },
  { id: '3', name: 'Boss Slayer', icon: '⚔️', description: 'Defeat your first Boss Battle' },
];

export const useStore = create<QuestForgeState>()(
  persist(
    (set) => ({
      user: {
        id: 'u1',
        name: 'Alex Rivera',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
        xp: 2450,
        level: 12,
        streak: 5,
        rank: 42,
        badges: [INITIAL_BADGES[0]],
      },
      library: [],
      leaderboard: [
        { id: 'l1', name: 'Sarah Chen', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah', xp: 12400, rank: 1 },
        { id: 'l2', name: 'Marcus Bloom', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus', xp: 11200, rank: 2 },
        { id: 'l3', name: 'Elena Vance', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena', xp: 9800, rank: 3 },
      ],
      addXP: (amount) => set((state) => {
        const newXP = state.user.xp + amount;
        const newLevel = Math.floor(Math.sqrt(newXP / 100)) + 1;
        return { user: { ...state.user, xp: newXP, level: newLevel } };
      }),
      addFile: (file) => set((state) => ({ library: [file, ...state.library] })),
      updateFileStatus: (id, status) => set((state) => ({
        library: state.library.map(f => f.id === id ? { ...f, status } : f)
      })),
      unlockBadge: (badgeId) => set((state) => {
        const badge = INITIAL_BADGES.find(b => b.id === badgeId);
        if (badge && !state.user.badges.find(b => b.id === badgeId)) {
          return { user: { ...state.user, badges: [...state.user.badges, { ...badge, unlockedAt: new Date().toISOString() }] } };
        }
        return state;
      }),
    }),
    { name: 'questforge-storage' }
  )
);
