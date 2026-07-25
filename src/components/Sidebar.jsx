import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Star, 
  FolderKanban, 
  Trash2, 
  UserCheck, 
  Upload, 
  Download,
  Briefcase,
  Heart,
  Crown,
  Truck,
  Folder,
  Plus
} from 'lucide-react';

const ICON_MAP = {
  Briefcase: Briefcase,
  Heart: Heart,
  Users: Users,
  Crown: Crown,
  Truck: Truck,
  Folder: Folder
};

export default function Sidebar({
  activeTab,
  onSelectTab,
  categories,
  selectedCategory,
  onSelectCategory,
  totalContactsCount,
  favoritesCount,
  trashCount,
  usersCount = 0,
  onOpenImportExportModal,
  onOpenCategoryModal
}) {
  return (
    <aside className="w-full lg:w-64 glass-panel rounded-2xl p-4 flex flex-col gap-6 shrink-0 h-fit">
      
      {/* Navigation Main Links */}
      <div className="space-y-1">
        <p className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">Main Menu</p>

        <button
          onClick={() => { onSelectTab('dashboard'); onSelectCategory(null); }}
          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
            activeTab === 'dashboard'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3">
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </div>
        </button>

        <button
          onClick={() => { onSelectTab('contacts'); onSelectCategory(null); }}
          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
            activeTab === 'contacts' && selectedCategory === null
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3">
            <Users className="w-4 h-4" />
            <span>All Contacts</span>
          </div>
          <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-semibold">
            {totalContactsCount}
          </span>
        </button>

        <button
          onClick={() => { onSelectTab('favorites'); onSelectCategory(null); }}
          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
            activeTab === 'favorites'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>Favorites</span>
          </div>
          <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">
            {favoritesCount}
          </span>
        </button>

        <button
          onClick={() => { onSelectTab('users'); onSelectCategory(null); }}
          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
            activeTab === 'users'
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
              : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
          }`}
        >
          <div className="flex items-center gap-3">
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>User Directory</span>
          </div>
          {usersCount !== undefined && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold border border-emerald-500/30">
              {usersCount}
            </span>
          )}
        </button>
      </div>

      {/* Categories Section */}
      <div>
        <div className="flex items-center justify-between px-3 mb-2">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Categories</p>
          <button
            onClick={onOpenCategoryModal}
            className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 font-medium"
            title="Manage Categories"
          >
            <Plus className="w-3.5 h-3.5" /> Manage
          </button>
        </div>

        <div className="space-y-1">
          {categories.map((cat) => {
            const catId = cat._id || cat.id;
            const IconComponent = ICON_MAP[cat.icon] || Folder;
            const isSelected = activeTab === 'contacts' && selectedCategory === catId;

            return (
              <button
                key={catId}
                onClick={() => {
                  onSelectTab('contacts');
                  onSelectCategory(catId);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium transition ${
                  isSelected
                    ? 'bg-slate-800 text-white border border-slate-700'
                    : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: cat.color }}
                  ></span>
                  <span className="truncate">{cat.name}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* System & Data Tools */}
      <div className="space-y-1 border-t border-slate-800/80 pt-4">
        <p className="px-3 text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">System & Storage</p>

        <button
          onClick={onOpenImportExportModal}
          className="w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-slate-800/60 hover:text-white transition"
        >
          <Download className="w-4 h-4 text-emerald-400" />
          <span>Import / Export Data</span>
        </button>

        <button
          onClick={() => { onSelectTab('trash'); onSelectCategory(null); }}
          className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium transition ${
            activeTab === 'trash'
              ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              : 'text-slate-400 hover:bg-slate-800/60 hover:text-rose-300'
          }`}
        >
          <div className="flex items-center gap-3">
            <Trash2 className="w-4 h-4" />
            <span>Recycle Bin</span>
          </div>
          {trashCount > 0 && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/30 text-rose-200 font-bold">
              {trashCount}
            </span>
          )}
        </button>

        <button
          onClick={() => { onSelectTab('profile'); onSelectCategory(null); }}
          className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium transition ${
            activeTab === 'profile'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
          }`}
        >
          <UserCheck className="w-4 h-4 text-indigo-400" />
          <span>Profile & Security</span>
        </button>
      </div>

      {/* Storage Status Footer */}
      <div className="mt-auto p-3 rounded-xl bg-slate-900/60 border border-slate-800 text-[11px] text-slate-400 space-y-1">
        <div className="flex items-center justify-between">
          <span className="font-semibold text-slate-300">Data Storage</span>
          <span className="text-emerald-400 font-bold">Active (JWT)</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
          <div className="bg-indigo-500 h-full w-2/3 rounded-full"></div>
        </div>
        <p className="text-[10px] text-slate-400">LocalStorage synchronized & isolated by user token.</p>
      </div>

    </aside>
  );
}
