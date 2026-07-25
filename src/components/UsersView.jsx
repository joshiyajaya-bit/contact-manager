import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  ShieldCheck, 
  Database, 
  Mail, 
  Phone, 
  Building2, 
  Briefcase, 
  Trash2, 
  Edit3, 
  Sparkles,
  CheckCircle2,
  Clock,
  KeyRound
} from 'lucide-react';

export default function UsersView({
  users = [],
  onOpenAddUserModal,
  onEditUser,
  onDeleteUser,
  onQuickAddDemoUser
}) {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  const filteredUsers = users.filter(u => {
    const matchesSearch = 
      (u.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (u.email || '').toLowerCase().includes(search.toLowerCase()) ||
      (u.company || '').toLowerCase().includes(search.toLowerCase()) ||
      (u.title || '').toLowerCase().includes(search.toLowerCase());

    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const adminCount = users.filter(u => u.role === 'Admin').length;
  const managerCount = users.filter(u => u.role === 'Manager').length;
  const memberCount = users.filter(u => u.role === 'Member' || !u.role).length;

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="p-6 lg:p-8 rounded-3xl bg-gradient-to-r from-indigo-950/90 via-slate-900/90 to-purple-950/90 border border-slate-700/80 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
              <Database className="w-3 h-3 text-emerald-400" /> Live MongoDB Collection: users
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
            User Management Directory
          </h1>
          <p className="text-xs lg:text-sm text-slate-300 max-w-xl">
            Create, update, and manage accounts stored in MongoDB. Users can sign in with their registered credentials and access the ContactHub ecosystem.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 relative z-10 w-full md:w-auto">
          {onQuickAddDemoUser && (
            <button
              onClick={onQuickAddDemoUser}
              className="px-4 py-3 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition flex items-center justify-center gap-2"
              title="Add a sample team member to MongoDB"
            >
              <Sparkles className="w-4 h-4 text-amber-400" /> Quick Seed User
            </button>
          )}

          <button
            onClick={onOpenAddUserModal}
            className="flex-1 md:flex-initial gradient-btn px-5 py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 transition"
          >
            <UserPlus className="w-4.5 h-4.5" /> Add New User
          </button>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl glass-panel border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-400">Total MongoDB Users</p>
            <p className="text-xl font-black text-white">{users.length}</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-400 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-400">Administrators</p>
            <p className="text-xl font-black text-white">{adminCount}</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-500/30 text-blue-400 flex items-center justify-center shrink-0">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-400">Managers</p>
            <p className="text-xl font-black text-white">{managerCount}</p>
          </div>
        </div>

        <div className="p-4 rounded-2xl glass-panel border border-slate-800 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-400">Team Members</p>
            <p className="text-xl font-black text-white">{memberCount}</p>
          </div>
        </div>
      </div>

      {/* Controls Bar: Search & Role Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 glass-panel p-4 rounded-2xl border border-slate-800">
        
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users by name, email, company..."
            className="w-full pl-10 pr-4 py-2 text-xs rounded-xl glass-input"
          />
        </div>

        {/* Role Filters */}
        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          {['ALL', 'Admin', 'Manager', 'Member'].map((role) => (
            <button
              key={role}
              onClick={() => setRoleFilter(role)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition shrink-0 ${
                roleFilter === role
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-slate-800/60 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {role === 'ALL' ? 'All Roles' : role}
            </button>
          ))}
        </div>

      </div>

      {/* Users Cards Grid */}
      {filteredUsers.length === 0 ? (
        <div className="p-12 text-center glass-panel rounded-3xl border border-slate-800 space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-white">No Users Found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            {search ? `No user records matching "${search}"` : 'No users registered in MongoDB database yet.'}
          </p>
          <button
            onClick={onOpenAddUserModal}
            className="gradient-btn px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-2 mt-2"
          >
            <UserPlus className="w-4 h-4" /> Add First User
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((u) => {
            const uid = u._id || u.id;
            return (
              <div
                key={uid}
                className="glass-panel p-5 rounded-2xl border border-slate-800/90 hover:border-indigo-500/40 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                
                {/* Top User Header */}
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                        alt={u.name}
                        className="w-12 h-12 rounded-2xl object-cover border border-slate-700 shrink-0 group-hover:scale-105 transition"
                      />
                      <div className="min-w-0">
                        <h3 className="font-bold text-sm text-white truncate group-hover:text-indigo-400 transition">
                          {u.name}
                        </h3>
                        <p className="text-[11px] text-slate-400 truncate flex items-center gap-1">
                          <Mail className="w-3 h-3 text-slate-400 shrink-0" /> {u.email}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full border shrink-0 ${
                        u.role === 'Admin'
                          ? 'bg-purple-500/20 text-purple-300 border-purple-500/30'
                          : u.role === 'Manager'
                          ? 'bg-blue-500/20 text-blue-300 border-blue-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                      }`}
                    >
                      {u.role || 'Member'}
                    </span>
                  </div>

                  {/* Details Grid */}
                  <div className="space-y-2 pt-2 border-t border-slate-800/80 text-xs">
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                        <Building2 className="w-3.5 h-3.5 text-indigo-400" /> Company:
                      </span>
                      <span className="font-medium text-slate-200 truncate max-w-[140px]">{u.company || 'Personal'}</span>
                    </div>

                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-indigo-400" /> Title:
                      </span>
                      <span className="font-medium text-slate-200 truncate max-w-[140px]">{u.title || 'Member'}</span>
                    </div>

                    {u.phone && (
                      <div className="flex items-center justify-between text-slate-300">
                        <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-indigo-400" /> Phone:
                        </span>
                        <span className="font-medium text-slate-200">{u.phone}</span>
                      </div>
                    )}
                  </div>

                  {/* MongoDB Document Reference */}
                  <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-[10px] text-slate-400 flex items-center justify-between font-mono">
                    <span className="flex items-center gap-1 text-slate-400">
                      <Database className="w-3 h-3 text-emerald-400" /> mongo_id:
                    </span>
                    <span className="text-emerald-300 font-bold truncate max-w-[120px]">{uid}</span>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'Active'}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEditUser(u)}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white transition"
                      title="Edit User in MongoDB"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteUser(uid)}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white transition"
                      title="Remove User from MongoDB"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
