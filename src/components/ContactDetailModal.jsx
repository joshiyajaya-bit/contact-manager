import React from 'react';
import { 
  X, 
  Star, 
  Phone, 
  Mail, 
  Building2, 
  MapPin, 
  Calendar, 
  Edit3, 
  Trash2, 
  Download, 
  Globe, 
  Link as LinkIcon, 
  ExternalLink,
  Briefcase, 
  FileText, 
  Share2,
  Tag
} from 'lucide-react';
import { exportTovCard } from '../services/exportImportService';

export default function ContactDetailModal({
  contact,
  categories,
  onClose,
  onEdit,
  onDelete,
  onToggleFavorite
}) {
  if (!contact) return null;

  const categoryObj = categories.find(cat => (cat._id || cat.id) === contact.category);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl my-8">
        
        {/* Banner / Header */}
        <div className="relative h-32 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-4">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/60 text-white hover:bg-slate-900/90 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute top-4 left-4">
            <button
              onClick={() => onToggleFavorite(contact.id)}
              className="px-3 py-1 rounded-full bg-slate-900/60 text-white hover:bg-slate-900/90 text-xs font-semibold flex items-center gap-1.5 backdrop-blur-sm"
            >
              <Star className={`w-4 h-4 ${contact.isFavorite ? 'text-amber-400 fill-amber-400' : 'text-slate-400'}`} />
              <span>{contact.isFavorite ? 'Starred Favorite' : 'Add Favorite'}</span>
            </button>
          </div>
        </div>

        {/* Profile Card Body */}
        <div className="px-6 pb-6 relative pt-0">
          
          {/* Avatar & Quick Stats */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 mb-6">
            <div className="flex items-end gap-4">
              <img
                src={contact.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                alt={`${contact.firstName} ${contact.lastName}`}
                className="w-24 h-24 rounded-3xl object-cover ring-4 ring-slate-900 shadow-xl bg-slate-800"
              />
              <div className="mb-1">
                <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
                  {contact.firstName} {contact.lastName}
                </h2>
                <p className="text-sm font-medium text-slate-300">
                  {contact.jobTitle ? `${contact.jobTitle} ` : ''}
                  {contact.company && <span className="text-indigo-400">@ {contact.company}</span>}
                </p>
                {categoryObj && (
                  <span
                    className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full border mt-1"
                    style={{
                      backgroundColor: `${categoryObj.color}25`,
                      borderColor: `${categoryObj.color}50`,
                      color: categoryObj.color
                    }}
                  >
                    {categoryObj.name}
                  </span>
                )}
              </div>
            </div>

            {/* Quick Action buttons */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onEdit(contact)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 flex items-center gap-1.5 transition"
              >
                <Edit3 className="w-3.5 h-3.5 text-indigo-400" /> Edit
              </button>
              <button
                onClick={() => exportTovCard(contact)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1.5 transition shadow-md"
              >
                <Download className="w-3.5 h-3.5" /> vCard
              </button>
              <button
                onClick={() => {
                  if (window.confirm(`Move ${contact.firstName} to Recycle Bin?`)) {
                    onDelete(contact.id);
                    onClose();
                  }
                }}
                className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 transition"
                title="Delete Contact"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Left Column: Contact Methods */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-1.5">
                Contact Details
              </h4>

              {contact.phone && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400">Mobile Phone</p>
                      <p className="text-sm font-semibold text-white">{contact.phone}</p>
                    </div>
                  </div>
                  <a
                    href={`tel:${contact.phone}`}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
                  >
                    Call
                  </a>
                </div>
              )}

              {contact.workPhone && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-500/20 text-blue-400">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400">Work Phone</p>
                      <p className="text-sm font-semibold text-white">{contact.workPhone}</p>
                    </div>
                  </div>
                  <a
                    href={`tel:${contact.workPhone}`}
                    className="px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold"
                  >
                    Call Work
                  </a>
                </div>
              )}

              {contact.email && (
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="flex items-center gap-3 truncate pr-2">
                    <div className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="truncate">
                      <p className="text-[11px] text-slate-400">Email Address</p>
                      <p className="text-sm font-semibold text-white truncate">{contact.email}</p>
                    </div>
                  </div>
                  <a
                    href={`mailto:${contact.email}`}
                    className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shrink-0"
                  >
                    Email
                  </a>
                </div>
              )}

              {contact.address && (
                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="p-2 rounded-lg bg-purple-500/20 text-purple-400 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Address</p>
                    <p className="text-xs font-semibold text-slate-200 leading-relaxed">{contact.address}</p>
                  </div>
                </div>
              )}

              {contact.birthday && (
                <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                  <div className="p-2 rounded-lg bg-pink-500/20 text-pink-400 shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[11px] text-slate-400">Birthday</p>
                    <p className="text-xs font-semibold text-white">{contact.birthday}</p>
                  </div>
                </div>
              )}

            </div>

            {/* Right Column: Notes, Tags & Social Profiles */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-1.5">
                Overview & Social Links
              </h4>

              {/* Tags */}
              {(contact.tags || []).length > 0 && (
                <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1.5">
                  <p className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5 text-indigo-400" /> Associated Tags
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {contact.tags.map((tag, idx) => (
                      <span key={idx} className="text-xs px-2.5 py-0.5 rounded-lg bg-slate-800 text-indigo-300 border border-slate-700">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Notes */}
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-1">
                <p className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5 text-amber-400" /> Internal Notes
                </p>
                <p className="text-xs text-slate-300 leading-relaxed whitespace-pre-line">
                  {contact.notes || 'No custom notes logged for this contact.'}
                </p>
              </div>

              {/* Social links */}
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                <p className="text-[11px] text-slate-400 font-medium">Social Accounts & Links</p>
                <div className="flex items-center gap-2">
                  {contact.socials?.linkedin ? (
                    <a
                      href={contact.socials.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-blue-600/20 text-blue-400 hover:bg-blue-600/40 transition flex items-center gap-1 text-xs"
                      title="LinkedIn"
                    >
                      <Globe className="w-4 h-4" /> <span className="text-[10px]">LinkedIn</span>
                    </a>
                  ) : null}
                  {contact.socials?.twitter ? (
                    <a
                      href={contact.socials.twitter}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-sky-500/20 text-sky-400 hover:bg-sky-500/40 transition flex items-center gap-1 text-xs"
                      title="Twitter"
                    >
                      <Globe className="w-4 h-4" /> <span className="text-[10px]">Twitter</span>
                    </a>
                  ) : null}
                  {contact.socials?.github ? (
                    <a
                      href={contact.socials.github}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-slate-700/40 text-slate-200 hover:bg-slate-700/70 transition flex items-center gap-1 text-xs"
                      title="GitHub"
                    >
                      <LinkIcon className="w-4 h-4" /> <span className="text-[10px]">GitHub</span>
                    </a>
                  ) : null}
                  {!contact.socials?.linkedin && !contact.socials?.twitter && !contact.socials?.github && (
                    <span className="text-xs text-slate-400 italic">No social links configured</span>
                  )}
                </div>
              </div>

            </div>

          </div>

          {/* Footer Metadata */}
          <div className="mt-6 pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
            <span>Created: {new Date(contact.createdAt).toLocaleDateString()}</span>
            <span>Last Updated: {new Date(contact.updatedAt).toLocaleDateString()}</span>
          </div>

        </div>

      </div>
    </div>
  );
}
