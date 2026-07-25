import React, { useState } from 'react';
import { X, FolderKanban, Plus, Trash2, Edit3, Check } from 'lucide-react';

const COLOR_SWATCHES = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316', '#64748b'];

export default function CategoryModal({
  categories,
  onClose,
  onCreateCategory,
  onUpdateCategory,
  onDeleteCategory
}) {
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState('');
  const [color, setColor] = useState('#3b82f6');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleStartCreate = () => {
    setEditingId('new');
    setName('');
    setColor('#3b82f6');
    setDescription('');
    setError('');
  };

  const handleStartEdit = (cat) => {
    setEditingId(cat._id || cat.id);
    setName(cat.name);
    setColor(cat.color || '#3b82f6');
    setDescription(cat.description || '');
    setError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Category name is required.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      if (editingId === 'new') {
        await onCreateCategory({ name: name.trim(), color, description: description.trim() });
      } else if (editingId) {
        await onUpdateCategory(editingId, { name: name.trim(), color, description: description.trim() });
      }
      setEditingId(null);
      setName('');
      setDescription('');
    } catch (err) {
      setError(err.message || 'Failed to save category.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg glass-panel rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-center gap-2">
            <FolderKanban className="w-5 h-5 text-indigo-400" />
            <h3 className="font-extrabold text-white text-lg">Category Manager</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 space-y-4 max-h-[70vh] overflow-y-auto">
          
          {/* Create New Category Form */}
          {editingId ? (
            <form onSubmit={handleSave} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-700 space-y-3">
              <h4 className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                {editingId === 'new' ? 'Create Category' : 'Edit Category'}
              </h4>

              {error && <p className="text-xs text-rose-400">{error}</p>}

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Contractors & Partners"
                  className="w-full px-3 py-1.5 text-xs rounded-xl glass-input"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Color Theme</label>
                <div className="flex items-center gap-2">
                  {COLOR_SWATCHES.map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`w-6 h-6 rounded-full transition ${color === c ? 'ring-2 ring-white scale-110' : 'opacity-70'}`}
                      style={{ backgroundColor: c }}
                    ></button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Description</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description..."
                  className="w-full px-3 py-1.5 text-xs rounded-xl glass-input"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingId(null)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="gradient-btn px-4 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" /> Save Category
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={handleStartCreate}
              className="w-full p-3 rounded-2xl bg-indigo-600/20 hover:bg-indigo-600/30 border border-indigo-500/30 text-indigo-200 text-xs font-bold flex items-center justify-center gap-2 transition"
            >
              <Plus className="w-4 h-4" /> Create New Category
            </button>
          )}

          {/* List of Existing Categories */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
              Existing Categories ({categories.length})
            </h4>

            <div className="divide-y divide-slate-800">
              {categories.map(cat => {
                const cid = cat._id || cat.id;
                return (
                  <div key={cid} className="py-2.5 px-3 rounded-xl flex items-center justify-between hover:bg-slate-900/60 transition">
                    <div className="flex items-center gap-3">
                      <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: cat.color }}></span>
                      <div>
                        <p className="text-xs font-bold text-white">{cat.name}</p>
                        <p className="text-[10px] text-slate-400">{cat.description || 'No description'}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleStartEdit(cat)}
                        className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white"
                        title="Edit Category"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {categories.length > 1 && (
                        <button
                          onClick={() => {
                            if (window.confirm(`Delete category "${cat.name}"?`)) {
                              onDeleteCategory(cid);
                            }
                          }}
                          className="p-1.5 rounded-lg hover:bg-rose-500/20 text-slate-400 hover:text-rose-400"
                          title="Delete Category"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
