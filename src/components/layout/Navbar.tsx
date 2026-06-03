import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, Upload, Library, Trophy, User, Sword, BarChart3 } from 'lucide-react';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Home' },
  { path: '/upload', icon: Upload, label: 'Upload' },
  { path: '/library', icon: Library, label: 'Library' },
  { path: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { path: '/analytics', icon: BarChart3, label: 'Stats' },
  { path: '/profile', icon: User, label: 'Profile' },
];

export const Navbar = () => {
  const location = useLocation();

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="fixed left-0 top-0 h-screen w-64 bg-dark border-r border-white/10 hidden lg:flex flex-col p-6 z-50">
        <div className="flex items-center gap-3 mb-10">
          <div className="p-2 bg-primary rounded-xl">
            <Sword className="text-white" size={24} />
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            QuestForge AI
          </h1>
        </div>

        <div className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <motion.div layoutId="nav-pill" className="ml-auto w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-dark/80 backdrop-blur-lg border-t border-white/10 flex lg:hidden justify-around p-4 z-50">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`p-2 rounded-lg ${location.pathname === item.path ? 'text-primary' : 'text-gray-400'}`}
          >
            <item.icon size={24} />
          </Link>
        ))}
      </nav>
    </>
  );
};
