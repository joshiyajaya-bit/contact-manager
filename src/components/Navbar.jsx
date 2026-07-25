import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Bell, 
  User, 
  LogOut, 
  Settings, 
  RotateCcw, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export default function Navbar({ 
  user, 
  searchQuery, 
  setSearchQuery, 
  onOpenAddModal, 
  onSelectTab, 
  onLogout,
  onResetData,
  activeTab
}) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);

  return (
    <header className="sticky top-0 z-30 w-full glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onSelectTab('dashboard')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight text-white">Contact<span className="text-indigo-400">Hub</span></span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">v1.0</span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">Centralized Enterprise Contact System</p>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="flex-1 max-w-md mx-2 relative hidden md:block">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name, email, phone, company..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl glass-input placeholder-slate-400 text-slate-100"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          
          {/* Quick Add Contact Button */}
          <button
            onClick={onOpenAddModal}
            className="gradient-btn px-3.5 py-2 rounded-xl text-sm font-semibold flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Contact</span>
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => { setShowNotifs(!showNotifs); setShowUserMenu(false); }}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 transition relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400"></span>
            </button>

            {showNotifs && (
              <div className="absolute right-0 mt-2 w-80 rounded-2xl glass-panel p-4 shadow-2xl z-50 animate-fade-in border border-slate-700/60">
                <div className="flex items-center justify-between border-b border-slate-700/60 pb-3 mb-3">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Bell className="w-4 h-4 text-indigo-400" /> Notifications
                  </h4>
                  <span className="text-xs text-slate-400">System Ready</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-200">
                    <p className="font-medium text-white">Cloud Sync Active</p>
                    <p className="text-slate-400 text-[11px]">All contacts local storage backed up securely with encrypted JWT token.</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-slate-800/60 text-slate-300">
                    <p className="font-medium text-slate-200">System Tip</p>
                    <p className="text-slate-400 text-[11px]">You can import CSV contacts or export vCards anytime from the sidebar menu.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar Menu */}
          <div className="relative">
            <button
              onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifs(false); }}
              className="flex items-center gap-2 p-1 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700/60 transition"
            >
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                alt={user?.name || 'User Avatar'}
                className="w-8 h-8 rounded-lg object-cover ring-2 ring-indigo-500/50"
              />
              <span className="text-sm font-medium text-slate-200 hidden lg:inline max-w-[120px] truncate">
                {user?.name || 'User'}
              </span>
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl glass-panel p-3 shadow-2xl z-50 animate-fade-in border border-slate-700/60">
                <div className="px-3 py-2 border-b border-slate-700/60 mb-2">
                  <p className="text-sm font-bold text-white truncate">{user?.name}</p>
                  <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                  <div className="mt-1.5 flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" /> Authenticated (JWT Session)
                  </div>
                </div>

                <div className="space-y-1">
                  <button
                    onClick={() => { onSelectTab('profile'); setShowUserMenu(false); }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-slate-800/80 hover:text-white flex items-center gap-2"
                  >
                    <User className="w-4 h-4 text-indigo-400" /> Account Profile
                  </button>

                  <button
                    onClick={() => { onSelectTab('profile'); setShowUserMenu(false); }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-slate-800/80 hover:text-white flex items-center gap-2"
                  >
                    <Settings className="w-4 h-4 text-blue-400" /> Settings & Security
                  </button>

                  <button
                    onClick={() => { onResetData(); setShowUserMenu(false); }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-amber-400 hover:bg-amber-500/10 flex items-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" /> Reset Demo Data
                  </button>

                  <div className="border-t border-slate-700/60 pt-1 mt-1">
                    <button
                      onClick={() => { onLogout(); setShowUserMenu(false); }}
                      className="w-full text-left px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-500/10 flex items-center gap-2"
                    >
                      <LogOut className="w-4 h-4" /> Log Out
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
}
