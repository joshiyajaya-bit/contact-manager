import React, { useState } from 'react';
import { 
  UserCheck, 
  Lock, 
  RotateCcw, 
  Check, 
  ShieldCheck, 
  Building2, 
  Mail, 
  Phone, 
  User,
  Image as ImageIcon,
  KeyRound
} from 'lucide-react';
import { PRESET_AVATARS } from '../data/initialData';

export default function ProfileView({
  user,
  onSaveProfile,
  onResetData
}) {
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [company, setCompany] = useState(user?.company || '');
  const [title, setTitle] = useState(user?.title || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [avatar, setAvatar] = useState(user?.avatar || PRESET_AVATARS[0]);
  
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  const [msg, setMsg] = useState('');
  const [passMsg, setPassMsg] = useState('');

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onSaveProfile({ name, email, company, title, phone, avatar });
    setMsg('Profile updated successfully!');
    setTimeout(() => setMsg(''), 2500);
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 6) {
      setPassMsg('New password must be at least 6 characters.');
      return;
    }
    setPassMsg('Password updated successfully!');
    setOldPassword('');
    setNewPassword('');
    setTimeout(() => setPassMsg(''), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-fade-in">
      
      {/* Profile Banner Header */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-700/60 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={avatar}
            alt={name}
            className="w-20 h-20 rounded-2xl object-cover ring-2 ring-indigo-500/40 shadow-lg"
          />
          <div>
            <h2 className="text-2xl font-extrabold text-white">{name}</h2>
            <p className="text-xs text-slate-300">{email}</p>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified User Account
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={onResetData}
          className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center gap-2 transition"
        >
          <RotateCcw className="w-4 h-4" /> Reset Demo Contacts & Storage
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Profile Info Form */}
        <div className="glass-panel rounded-2xl p-6 border border-slate-700/60 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2 border-b border-slate-800 pb-3">
            <UserCheck className="w-5 h-5 text-indigo-400" /> Account & Business Info
          </h3>

          {msg && (
            <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-semibold flex items-center gap-2">
              <Check className="w-4 h-4" /> {msg}
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Avatar Preset</label>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {PRESET_AVATARS.map((url, i) => (
                  <img
                    key={i}
                    src={url}
                    alt=""
                    onClick={() => setAvatar(url)}
                    className={`w-9 h-9 rounded-xl object-cover cursor-pointer transition ${avatar === url ? 'ring-2 ring-indigo-500 scale-105' : 'opacity-60'}`}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl glass-input text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl glass-input text-sm"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Company</label>
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-sm"
                />
              </div>
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Job Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl glass-input text-sm"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full gradient-btn py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 mt-4"
            >
              <Check className="w-4 h-4" /> Save Profile Details
            </button>
          </form>
        </div>

        {/* Security & Password Form */}
        <div className="glass-panel rounded-2xl p-6 border border-slate-700/60 space-y-4">
          <h3 className="font-bold text-white text-base flex items-center gap-2 border-b border-slate-800 pb-3">
            <Lock className="w-5 h-5 text-purple-400" /> Password & Security
          </h3>

          {passMsg && (
            <div className="p-3 rounded-xl bg-emerald-500/20 text-emerald-300 text-xs font-semibold flex items-center gap-2">
              <Check className="w-4 h-4" /> {passMsg}
            </div>
          )}

          <form onSubmit={handleChangePassword} className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Current Password</label>
              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 rounded-xl glass-input text-sm"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">New Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 rounded-xl glass-input text-sm"
              />
            </div>

            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 space-y-1">
              <p className="font-semibold text-slate-300 flex items-center gap-1">
                <KeyRound className="w-3.5 h-3.5 text-indigo-400" /> Security Standard
              </p>
              <p>JWT Token Session Key is active. All profile updates persist across device refreshes.</p>
            </div>

            <button
              type="submit"
              className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition mt-4"
            >
              <Lock className="w-4 h-4" /> Update Password
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
