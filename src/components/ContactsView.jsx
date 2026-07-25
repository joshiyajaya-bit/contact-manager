import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Grid, 
  List as ListIcon, 
  Filter, 
  Star, 
  Plus, 
  MoreVertical, 
  Phone, 
  Mail, 
  Building2, 
  User, 
  Trash2, 
  Edit3, 
  Download, 
  ExternalLink,
  CheckSquare,
  Square,
  Sparkles,
  ArrowUpDown
} from 'lucide-react';
import { exportToCSV, exportTovCard } from '../services/exportImportService';

export default function ContactsView({
  contacts,
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  setSearchQuery,
  onOpenAddModal,
  onSelectContact,
  onEditContact,
  onDeleteContact,
  onToggleFavorite,
  isFavoritesOnly = false
}) {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
  const [sortBy, setSortBy] = useState('name_asc'); // 'name_asc', 'name_desc', 'company', 'date_desc'
  const [selectedTag, setSelectedTag] = useState(null);
  const [selectedContactIds, setSelectedContactIds] = useState([]);

  // Extract all unique tags
  const allTags = useMemo(() => {
    const set = new Set();
    contacts.forEach(c => (c.tags || []).forEach(t => set.add(t)));
    return Array.from(set);
  }, [contacts]);

  // Filter & Sort Contacts
  const filteredContacts = useMemo(() => {
    return contacts.filter(c => {
      // Favorite filter
      if (isFavoritesOnly && !c.isFavorite) return false;

      // Category filter
      if (selectedCategory) {
        const targetId = String(typeof selectedCategory === 'object' ? (selectedCategory._id || selectedCategory.id) : selectedCategory);
        const catVal = String(typeof c.category === 'object' ? (c.category._id || c.category.id || c.category.name) : (c.category || ''));
        if (catVal !== targetId && String(c.category) !== targetId && c.category?.name !== selectedCategory.name) return false;
      }

      // Tag filter
      if (selectedTag && !(c.tags || []).includes(selectedTag)) return false;

      // Search query across name, email, phone, company, title, notes
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const fullName = `${c.firstName || ''} ${c.lastName || ''}`.toLowerCase();
        const matchesName = fullName.includes(query);
        const matchesEmail = (c.email || '').toLowerCase().includes(query);
        const matchesPhone = (c.phone || '').includes(query) || (c.workPhone || '').includes(query);
        const matchesCompany = (c.company || '').toLowerCase().includes(query);
        const matchesTitle = (c.jobTitle || '').toLowerCase().includes(query);

        if (!matchesName && !matchesEmail && !matchesPhone && !matchesCompany && !matchesTitle) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'name_asc') {
        const nameA = `${a.firstName} ${a.lastName}`.toLowerCase();
        const nameB = `${b.firstName} ${b.lastName}`.toLowerCase();
        return nameA.localeCompare(nameB);
      }
      if (sortBy === 'name_desc') {
        const nameA = `${a.firstName} ${a.lastName}`.toLowerCase();
        const nameB = `${b.firstName} ${b.lastName}`.toLowerCase();
        return nameB.localeCompare(nameA);
      }
      if (sortBy === 'company') {
        return (a.company || '').localeCompare(b.company || '');
      }
      if (sortBy === 'date_desc') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return 0;
    });
  }, [contacts, isFavoritesOnly, selectedCategory, selectedTag, searchQuery, sortBy]);

  // Handle Select All / Toggle Select
  const handleToggleSelectAll = () => {
    if (selectedContactIds.length === filteredContacts.length) {
      setSelectedContactIds([]);
    } else {
      setSelectedContactIds(filteredContacts.map(c => c.id));
    }
  };

  const handleToggleSelectOne = (id, e) => {
    e.stopPropagation();
    if (selectedContactIds.includes(id)) {
      setSelectedContactIds(selectedContactIds.filter(i => i !== id));
    } else {
      setSelectedContactIds([...selectedContactIds, id]);
    }
  };

  const handleBatchExport = () => {
    const selected = contacts.filter(c => selectedContactIds.includes(c.id));
    exportToCSV(selected, 'batch_selected_contacts.csv');
  };

  const handleBatchDelete = () => {
    if (window.confirm(`Are you sure you want to move ${selectedContactIds.length} contacts to Recycle Bin?`)) {
      selectedContactIds.forEach(id => onDeleteContact(id));
      setSelectedContactIds([]);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Top Header & Filter Controls Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-700/60 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        
        {/* Title / Category Info */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
            {isFavoritesOnly ? <Star className="w-5 h-5 text-amber-400 fill-amber-400" /> : <User className="w-5 h-5" />}
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              {isFavoritesOnly ? 'Favorite Contacts' : selectedCategory ? (
                categories.find(c => c.id === selectedCategory)?.name || 'Category Contacts'
              ) : 'All Contacts'}
            </h2>
            <p className="text-xs text-slate-400">
              Showing {filteredContacts.length} of {contacts.length} total contacts
            </p>
          </div>
        </div>

        {/* Action Controls & Filters */}
        <div className="flex flex-wrap items-center gap-2.5">
          
          {/* Search Box */}
          <div className="relative min-w-[200px] flex-1 sm:flex-none">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filter contacts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl glass-input text-white"
            />
          </div>

          {/* Category Dropdown */}
          <select
            value={selectedCategory || ''}
            onChange={(e) => onSelectCategory(e.target.value || null)}
            className="px-3 py-1.5 text-xs rounded-xl glass-input text-slate-200"
          >
            <option value="" className="bg-slate-900">All Categories</option>
            {categories.map(cat => {
              const cid = cat._id || cat.id;
              return (
                <option key={cid} value={cid} className="bg-slate-900">
                  {cat.name}
                </option>
              );
            })}
          </select>

          {/* Tag Filter Dropdown */}
          {allTags.length > 0 && (
            <select
              value={selectedTag || ''}
              onChange={(e) => setSelectedTag(e.target.value || null)}
              className="px-3 py-1.5 text-xs rounded-xl glass-input text-slate-200"
            >
              <option value="" className="bg-slate-900">All Tags</option>
              {allTags.map(tag => (
                <option key={tag} value={tag} className="bg-slate-900">#{tag}</option>
              ))}
            </select>
          )}

          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-xl glass-input text-slate-200"
          >
            <option value="name_asc" className="bg-slate-900">Sort: Name (A-Z)</option>
            <option value="name_desc" className="bg-slate-900">Sort: Name (Z-A)</option>
            <option value="company" className="bg-slate-900">Sort: Company</option>
            <option value="date_desc" className="bg-slate-900">Sort: Recently Added</option>
          </select>

          {/* Grid / Table View Switcher */}
          <div className="flex items-center rounded-xl bg-slate-900/80 p-1 border border-slate-800">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition ${viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg transition ${viewMode === 'table' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'}`}
              title="List Table View"
            >
              <ListIcon className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Batch Actions Bar (when contacts selected) */}
      {selectedContactIds.length > 0 && (
        <div className="glass-panel rounded-xl p-3 border border-indigo-500/40 bg-indigo-950/30 flex items-center justify-between animate-slide-up">
          <span className="text-xs font-bold text-indigo-200 flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-indigo-400" /> {selectedContactIds.length} contacts selected
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={handleBatchExport}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 transition"
            >
              <Download className="w-3.5 h-3.5" /> Export Selected CSV
            </button>
            <button
              onClick={handleBatchDelete}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-600 hover:bg-rose-500 text-white flex items-center gap-1.5 transition"
            >
              <Trash2 className="w-3.5 h-3.5" /> Move to Recycle Bin
            </button>
            <button
              onClick={() => setSelectedContactIds([])}
              className="text-xs text-slate-400 hover:text-white px-2"
            >
              Deselect All
            </button>
          </div>
        </div>
      )}

      {/* Contacts Content Section */}
      {filteredContacts.length === 0 ? (
        <div className="glass-panel rounded-2xl p-12 text-center border border-slate-700/60 space-y-3">
          <User className="w-12 h-12 text-slate-500 mx-auto" />
          <h3 className="text-lg font-bold text-white">No contacts found</h3>
          <p className="text-sm text-slate-400 max-w-sm mx-auto">
            No contact records matched your search filters or selected category. Try clearing filters or create a new contact.
          </p>
          <button
            onClick={onOpenAddModal}
            className="gradient-btn px-4 py-2 rounded-xl text-xs font-semibold inline-flex items-center gap-2 mt-2"
          >
            <Plus className="w-4 h-4" /> Add Contact Now
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        
        /* --- GRID VIEW --- */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredContacts.map(contact => {
            const categoryObj = categories.find(cat => (cat._id || cat.id) === contact.category);
            const isSelected = selectedContactIds.includes(contact.id);

            return (
              <div
                key={contact.id}
                onClick={() => onSelectContact(contact)}
                className={`glass-card rounded-2xl p-4 flex flex-col justify-between cursor-pointer group relative border ${
                  isSelected ? 'border-indigo-500 ring-2 ring-indigo-500/30' : 'border-slate-800'
                }`}
              >
                {/* Checkbox & Favorite top bar */}
                <div className="flex items-center justify-between mb-3">
                  <button
                    onClick={(e) => handleToggleSelectOne(contact.id, e)}
                    className="text-slate-400 hover:text-indigo-400"
                  >
                    {isSelected ? (
                      <CheckSquare className="w-4 h-4 text-indigo-400 fill-indigo-500/20" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-500 group-hover:text-slate-300" />
                    )}
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFavorite(contact.id);
                    }}
                    className="p-1 rounded-lg hover:bg-slate-800 transition"
                    title={contact.isFavorite ? 'Remove Favorite' : 'Mark as Favorite'}
                  >
                    <Star
                      className={`w-4 h-4 transition ${
                        contact.isFavorite ? 'text-amber-400 fill-amber-400' : 'text-slate-500 hover:text-amber-400'
                      }`}
                    />
                  </button>
                </div>

                {/* Avatar & Core Information */}
                <div className="text-center mb-4">
                  <div className="relative inline-block mx-auto mb-2">
                    <img
                      src={contact.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                      alt={`${contact.firstName} ${contact.lastName}`}
                      className="w-16 h-16 rounded-2xl object-cover ring-2 ring-indigo-500/30 mx-auto shadow-md"
                    />
                    {categoryObj && (
                      <span
                        className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-slate-900"
                        style={{ backgroundColor: categoryObj.color }}
                        title={categoryObj.name}
                      ></span>
                    )}
                  </div>

                  <h3 className="font-extrabold text-white text-base group-hover:text-indigo-300 transition line-clamp-1">
                    {contact.firstName} {contact.lastName}
                  </h3>

                  {contact.jobTitle && (
                    <p className="text-xs text-slate-400 line-clamp-1">{contact.jobTitle}</p>
                  )}

                  {contact.company && (
                    <p className="text-xs font-semibold text-indigo-400 mt-0.5 flex items-center justify-center gap-1">
                      <Building2 className="w-3 h-3" /> {contact.company}
                    </p>
                  )}
                </div>

                {/* Tags preview */}
                {(contact.tags || []).length > 0 && (
                  <div className="flex flex-wrap gap-1 justify-center mb-4">
                    {contact.tags.slice(0, 2).map((t, idx) => (
                      <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                        #{t}
                      </span>
                    ))}
                    {contact.tags.length > 2 && (
                      <span className="text-[10px] text-slate-400">+{contact.tags.length - 2}</span>
                    )}
                  </div>
                )}

                {/* Contact Quick Actions Footer */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-1 text-xs">
                  <div className="flex items-center gap-1">
                    {contact.phone && (
                      <a
                        href={`tel:${contact.phone}`}
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/30 transition"
                        title={`Call ${contact.phone}`}
                      >
                        <Phone className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {contact.email && (
                      <a
                        href={`mailto:${contact.email}`}
                        onClick={(e) => e.stopPropagation()}
                        className="p-1.5 rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/30 transition"
                        title={`Email ${contact.email}`}
                      >
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        exportTovCard(contact);
                      }}
                      className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/30 transition"
                      title="Download vCard (.vcf)"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditContact(contact);
                      }}
                      className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
                      title="Edit Contact"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm(`Move ${contact.firstName} ${contact.lastName} to Recycle Bin?`)) {
                          onDeleteContact(contact.id);
                        }
                      }}
                      className="p-1.5 rounded-lg hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition"
                      title="Delete Contact"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      ) : (

        /* --- TABLE / LIST VIEW --- */
        <div className="glass-panel rounded-2xl overflow-hidden border border-slate-700/60">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-900/80 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-3.5 w-10 text-center">
                    <button onClick={handleToggleSelectAll} className="text-slate-400 hover:text-white">
                      {selectedContactIds.length === filteredContacts.length ? (
                        <CheckSquare className="w-4 h-4 text-indigo-400" />
                      ) : (
                        <Square className="w-4 h-4" />
                      )}
                    </button>
                  </th>
                  <th className="p-3.5">Contact Name</th>
                  <th className="p-3.5">Company & Role</th>
                  <th className="p-3.5">Email</th>
                  <th className="p-3.5">Phone</th>
                  <th className="p-3.5">Category</th>
                  <th className="p-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredContacts.map(contact => {
                  const categoryObj = categories.find(cat => cat.id === contact.category);
                  const isSelected = selectedContactIds.includes(contact.id);

                  return (
                    <tr
                      key={contact.id || contact._id}
                      onClick={() => onSelectContact(contact)}
                      className={`hover:bg-slate-800/50 cursor-pointer transition ${
                        isSelected ? 'bg-indigo-950/40' : ''
                      }`}
                    >
                      <td className="p-3.5 text-center" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={(e) => handleToggleSelectOne(contact.id || contact._id, e)}
                          className="text-slate-400 hover:text-indigo-400"
                        >
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-indigo-400" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-500" />
                          )}
                        </button>
                      </td>

                      <td className="p-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={contact.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'}
                            alt=""
                            className="w-9 h-9 rounded-xl object-cover ring-1 ring-slate-700"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-white">{contact.firstName} {contact.lastName}</span>
                              <button
                                onClick={(e) => { e.stopPropagation(); onToggleFavorite(contact.id || contact._id); }}
                              >
                                <Star className={`w-3.5 h-3.5 ${contact.isFavorite ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
                              </button>
                            </div>
                            <span className="text-xs text-slate-400">{contact.jobTitle || 'No title'}</span>
                          </div>
                        </div>
                      </td>

                      <td className="p-3.5">
                        <span className="font-semibold text-slate-200">{contact.company || '-'}</span>
                      </td>

                      <td className="p-3.5 text-xs text-slate-300">
                        {contact.email ? (
                          <a href={`mailto:${contact.email}`} onClick={(e) => e.stopPropagation()} className="hover:text-blue-400 underline">
                            {contact.email}
                          </a>
                        ) : '-'}
                      </td>

                      <td className="p-3.5 text-xs text-slate-300">
                        {contact.phone ? (
                          <a href={`tel:${contact.phone}`} onClick={(e) => e.stopPropagation()} className="hover:text-emerald-400">
                            {contact.phone}
                          </a>
                        ) : '-'}
                      </td>

                      <td className="p-3.5">
                        {categoryObj && (
                          <span
                            className="text-[11px] font-medium px-2.5 py-1 rounded-full border"
                            style={{
                              backgroundColor: `${categoryObj.color}20`,
                              borderColor: `${categoryObj.color}40`,
                              color: categoryObj.color
                            }}
                          >
                            {categoryObj.name}
                          </span>
                        )}
                      </td>

                      <td className="p-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => onEditContact(contact)}
                            className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-300"
                            title="Edit"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => exportTovCard(contact)}
                            className="p-1.5 rounded-lg hover:bg-slate-700 text-indigo-400"
                            title="vCard"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (window.confirm(`Delete ${contact.firstName}?`)) onDeleteContact(contact.id);
                            }}
                            className="p-1.5 rounded-lg hover:bg-rose-500/20 text-rose-400"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      )}

    </div>
  );
}
