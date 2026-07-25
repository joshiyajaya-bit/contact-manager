import React from 'react';
import { 
  Users, 
  Star, 
  FolderKanban, 
  Trash2, 
  Plus, 
  Download, 
  Upload, 
  ArrowUpRight, 
  Phone, 
  Mail, 
  Building2, 
  Clock,
  Sparkles,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';

export default function DashboardView({
  contacts,
  categories,
  trashCount,
  onOpenAddModal,
  onOpenImportExportModal,
  onSelectTab,
  onSelectCategory,
  onSelectContact
}) {
  const totalContacts = contacts.length;
  const favorites = contacts.filter(c => c.isFavorite);
  const recentContacts = [...contacts]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);
  
  const recentlyUpdated = [...contacts]
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
    .slice(0, 4);

  // Calculate Category breakdown
  const categoryCounts = categories.map(cat => {
    const cid = String(cat._id || cat.id || '');
    const count = contacts.filter(c => {
      if (!c.category) return false;
      const catVal = typeof c.category === 'object' ? (c.category._id || c.category.id || c.category.name) : c.category;
      const catValStr = String(catVal || '');
      return catValStr === cid || catValStr === String(cat.id || '') || catValStr === cat.name || (c.category && c.category.name === cat.name);
    }).length;
    const percentage = totalContacts > 0 ? Math.round((count / totalContacts) * 100) : 0;
    return { ...cat, cid, count, percentage };
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl glass-panel p-6 border border-slate-700/60 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Secure Session Active
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">
              Welcome back to <span className="gradient-text">ContactHub</span>
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-xl">
              You have <strong className="text-white font-semibold">{totalContacts} contacts</strong> saved across {categories.length} categories. Quick dial favorites or manage your directory below.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenAddModal}
              className="gradient-btn px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-lg"
            >
              <Plus className="w-4 h-4" /> Add New Contact
            </button>
            <button
              onClick={onOpenImportExportModal}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-emerald-400" /> Export Data
            </button>
          </div>
        </div>

        {/* Decorative background glow */}
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1: Total Contacts */}
        <div 
          onClick={() => { onSelectTab('contacts'); onSelectCategory(null); }}
          className="glass-card rounded-2xl p-4 cursor-pointer hover:border-indigo-500/50"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Contacts</span>
            <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center border border-blue-500/30">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">{totalContacts}</span>
            <span className="text-xs text-emerald-400 font-semibold flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> 100% synced
            </span>
          </div>
        </div>

        {/* Card 2: Favorites */}
        <div 
          onClick={() => onSelectTab('favorites')}
          className="glass-card rounded-2xl p-4 cursor-pointer hover:border-amber-500/50"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Favorite Contacts</span>
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Star className="w-5 h-5 fill-amber-400" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">{favorites.length}</span>
            <span className="text-xs text-slate-400">Quick Access</span>
          </div>
        </div>

        {/* Card 3: Categories Count */}
        <div 
          onClick={() => onSelectTab('contacts')}
          className="glass-card rounded-2xl p-4 cursor-pointer hover:border-purple-500/50"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Active Categories</span>
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center border border-purple-500/30">
              <FolderKanban className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">{categories.length}</span>
            <span className="text-xs text-indigo-400 font-semibold">Organized</span>
          </div>
        </div>

        {/* Card 4: Recycle Bin */}
        <div 
          onClick={() => onSelectTab('trash')}
          className="glass-card rounded-2xl p-4 cursor-pointer hover:border-rose-500/50"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Recycle Bin</span>
            <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/30">
              <Trash2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-white">{trashCount}</span>
            <span className="text-xs text-slate-400">Soft Deleted</span>
          </div>
        </div>

      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Favorites Quick Dial & Recent Contacts */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Quick Dial Favorites Carousel */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-700/60">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                <h3 className="font-bold text-white text-base">Favorite Contacts Quick Dial</h3>
              </div>
              <button 
                onClick={() => onSelectTab('favorites')}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                View All <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {favorites.length === 0 ? (
              <div className="p-6 text-center text-slate-400 text-sm bg-slate-900/40 rounded-xl border border-slate-800">
                No favorite contacts star-marked yet. Mark contacts as favorites for instant access.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {favorites.slice(0, 4).map(contact => (
                  <div
                    key={contact.id}
                    onClick={() => onSelectContact(contact)}
                    className="glass-card rounded-xl p-3 flex items-center justify-between cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 truncate">
                      <img
                        src={contact.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                        alt={contact.firstName}
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-amber-400/40 shrink-0"
                      />
                      <div className="truncate">
                        <p className="font-semibold text-sm text-white group-hover:text-amber-300 transition truncate">
                          {contact.firstName} {contact.lastName}
                        </p>
                        <p className="text-xs text-slate-400 truncate">{contact.company || contact.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      {contact.phone && (
                        <a
                          href={`tel:${contact.phone}`}
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/40 transition"
                          title={`Call ${contact.phone}`}
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {contact.email && (
                        <a
                          href={`mailto:${contact.email}`}
                          onClick={(e) => e.stopPropagation()}
                          className="p-2 rounded-lg bg-blue-500/20 text-blue-300 hover:bg-blue-500/40 transition"
                          title={`Email ${contact.email}`}
                        >
                          <Mail className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recently Added Contacts */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-700/60">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-white text-base">Recently Added Contacts</h3>
              </div>
              <button
                onClick={() => { onSelectTab('contacts'); onSelectCategory(null); }}
                className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
              >
                View Directory <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-800/80">
              {recentContacts.map(contact => {
                const categoryObj = categories.find(cat => cat.id === contact.category);
                return (
                  <div
                    key={contact.id}
                    onClick={() => onSelectContact(contact)}
                    className="py-3 flex items-center justify-between hover:bg-slate-800/40 px-2 rounded-xl cursor-pointer transition"
                  >
                    <div className="flex items-center gap-3 truncate">
                      <img
                        src={contact.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                        alt={contact.firstName}
                        className="w-10 h-10 rounded-full object-cover ring-1 ring-slate-700"
                      />
                      <div className="truncate">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-sm text-slate-100 truncate">
                            {contact.firstName} {contact.lastName}
                          </p>
                          {contact.isFavorite && (
                            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-slate-400 truncate">
                          {contact.jobTitle ? `${contact.jobTitle} at ` : ''}{contact.company || contact.email}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {categoryObj && (
                        <span 
                          className="text-[11px] font-medium px-2.5 py-1 rounded-full border text-slate-200 hidden sm:inline"
                          style={{ 
                            backgroundColor: `${categoryObj.color}20`, 
                            borderColor: `${categoryObj.color}40`,
                            color: categoryObj.color
                          }}
                        >
                          {categoryObj.name}
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400 hidden md:inline">
                        {new Date(contact.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Col: Category Distribution & Quick Tools */}
        <div className="space-y-6">
          
          {/* Category Distribution Breakdown */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-700/60">
            <h3 className="font-bold text-white text-base mb-4 flex items-center gap-2">
              <FolderKanban className="w-5 h-5 text-purple-400" /> Category Breakdown
            </h3>

            <div className="space-y-4">
              {categoryCounts.map(cat => (
                <div 
                  key={cat.cid || cat._id || cat.id} 
                  className="space-y-1.5 cursor-pointer group"
                  onClick={() => { onSelectTab('contacts'); onSelectCategory(cat.cid || cat._id || cat.id); }}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-200 group-hover:text-indigo-300 transition flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }}></span>
                      {cat.name}
                    </span>
                    <span className="text-slate-400 font-semibold">{cat.count} ({cat.percentage}%)</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick System Tools Card */}
          <div className="glass-panel rounded-2xl p-5 border border-slate-700/60 bg-slate-900/80">
            <h3 className="font-bold text-white text-sm mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" /> Quick Data Management
            </h3>

            <div className="space-y-2 text-xs">
              <button
                onClick={onOpenImportExportModal}
                className="w-full p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-slate-200 font-medium flex items-center justify-between transition"
              >
                <div className="flex items-center gap-2">
                  <Upload className="w-4 h-4 text-blue-400" /> Import Contacts from CSV
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </button>

              <button
                onClick={onOpenImportExportModal}
                className="w-full p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700/80 border border-slate-700 text-slate-200 font-medium flex items-center justify-between transition"
              >
                <div className="flex items-center gap-2">
                  <Download className="w-4 h-4 text-emerald-400" /> Download All Contacts (vCard)
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
