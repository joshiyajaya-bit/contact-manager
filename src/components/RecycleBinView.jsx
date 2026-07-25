import React from 'react';
import { Trash2, RotateCcw, ShieldAlert, CheckCircle2, User } from 'lucide-react';

export default function RecycleBinView({
  trashContacts,
  onRestoreContact,
  onPermanentDelete,
  onEmptyTrash
}) {
  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-rose-500/30 bg-rose-950/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Trash2 className="w-5 h-5 text-rose-400" />
            <h2 className="text-xl font-extrabold text-white">Recycle Bin (Soft Deleted Contacts)</h2>
          </div>
          <p className="text-xs text-slate-300">
            Contacts in the Recycle Bin are held safely. You can restore them anytime or permanently delete them.
          </p>
        </div>

        {trashContacts.length > 0 && (
          <button
            onClick={() => {
              if (window.confirm('Are you sure you want to permanently clear all items in the Recycle Bin? This action cannot be undone.')) {
                onEmptyTrash();
              }
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white shadow-lg transition flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" /> Empty Recycle Bin
          </button>
        )}
      </div>

      {/* Trash list */}
      {trashContacts.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center border border-slate-700/60 space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
          <h3 className="text-lg font-bold text-white">Recycle Bin is Empty</h3>
          <p className="text-sm text-slate-400 max-w-sm mx-auto">
            No contacts currently in the trash. When you delete a contact, it will be stored here safely before permanent removal.
          </p>
        </div>
      ) : (
        <div className="glass-panel rounded-2xl p-4 border border-slate-700/60">
          <div className="divide-y divide-slate-800/80">
            {trashContacts.map((contact) => (
              <div key={contact.id} className="py-3 flex items-center justify-between hover:bg-slate-900/60 px-3 rounded-xl transition">
                <div className="flex items-center gap-3 truncate">
                  <img
                    src={contact.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                    alt=""
                    className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-700 grayscale opacity-80"
                  />
                  <div className="truncate">
                    <p className="font-bold text-sm text-slate-200 truncate">
                      {contact.firstName} {contact.lastName}
                    </p>
                    <p className="text-xs text-slate-400 truncate">
                      {contact.email || contact.phone || contact.company || 'No details'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => onRestoreContact(contact.id)}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5 transition"
                    title="Restore Contact"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Restore
                  </button>

                  <button
                    onClick={() => {
                      if (window.confirm(`Permanently delete ${contact.firstName} ${contact.lastName}?`)) {
                        onPermanentDelete(contact.id);
                      }
                    }}
                    className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition"
                    title="Delete Permanently"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
