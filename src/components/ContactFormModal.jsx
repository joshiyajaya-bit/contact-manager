import React, { useState, useEffect } from 'react';
import { 
  X, 
  User, 
  Mail, 
  Phone, 
  Building2, 
  Briefcase, 
  MapPin, 
  Calendar, 
  Star, 
  Tag, 
  FileText, 
  Globe, 
  Link as LinkIcon, 
  Image as ImageIcon, 
  Check, 
  AlertTriangle 
} from 'lucide-react';
import { PRESET_AVATARS } from '../data/initialData';

export default function ContactFormModal({
  contactToEdit,
  categories,
  onClose,
  onSave,
  existingContacts
}) {
  const isEditing = !!contactToEdit;

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    workPhone: '',
    company: '',
    jobTitle: '',
    category: categories[0]?._id || categories[0]?.id || 'cat_work',
    isFavorite: false,
    avatar: PRESET_AVATARS[0],
    address: '',
    birthday: '',
    notes: '',
    tagsString: '',
    linkedin: '',
    twitter: '',
    github: ''
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [duplicateWarning, setDuplicateWarning] = useState(null);

  useEffect(() => {
    if (contactToEdit) {
      setFormData({
        firstName: contactToEdit.firstName || '',
        lastName: contactToEdit.lastName || '',
        email: contactToEdit.email || '',
        phone: contactToEdit.phone || '',
        workPhone: contactToEdit.workPhone || '',
        company: contactToEdit.company || '',
        jobTitle: contactToEdit.jobTitle || '',
        category: contactToEdit.category || (categories[0]?.id || 'cat_work'),
        isFavorite: contactToEdit.isFavorite || false,
        avatar: contactToEdit.avatar || PRESET_AVATARS[0],
        address: contactToEdit.address || '',
        birthday: contactToEdit.birthday || '',
        notes: contactToEdit.notes || '',
        tagsString: (contactToEdit.tags || []).join(', '),
        linkedin: contactToEdit.socials?.linkedin || '',
        twitter: contactToEdit.socials?.twitter || '',
        github: contactToEdit.socials?.github || ''
      });
    }
  }, [contactToEdit, categories]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setErrorMsg('');
    setDuplicateWarning(null);
  };

  const handleAvatarFile = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, avatar: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const hasIdentifier = 
      formData.firstName.trim() || 
      formData.lastName.trim() || 
      formData.company.trim() || 
      formData.email.trim() || 
      formData.phone.trim() || 
      formData.workPhone.trim();

    if (!hasIdentifier) {
      setErrorMsg('Please enter at least a Name, Company, Email, or Phone number.');
      return;
    }

    // Default firstName if blank but company/phone provided
    const computedFirstName = formData.firstName.trim() || formData.company.trim() || formData.phone.trim() || 'New Contact';

    // Check for duplicate contact email/phone when creating
    if (!isEditing && existingContacts) {
      const duplicate = existingContacts.find(c =>
        (formData.email && c.email && c.email.toLowerCase() === formData.email.toLowerCase()) ||
        (formData.phone && c.phone && c.phone.replace(/\D/g, '') === formData.phone.replace(/\D/g, ''))
      );

      if (duplicate && !duplicateWarning) {
        setDuplicateWarning(duplicate);
        return; // Pause submit to show duplicate alert first
      }
    }

    const parsedTags = formData.tagsString
      .split(',')
      .map(t => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    const contactPayload = {
      firstName: computedFirstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      workPhone: formData.workPhone,
      company: formData.company,
      jobTitle: formData.jobTitle,
      category: formData.category || categories[0]?._id || categories[0]?.id || 'cat_work',
      isFavorite: formData.isFavorite,
      avatar: formData.avatar,
      address: formData.address,
      birthday: formData.birthday,
      notes: formData.notes,
      tags: parsedTags,
      socials: {
        linkedin: formData.linkedin,
        twitter: formData.twitter,
        github: formData.github
      }
    };

    onSave(contactPayload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl my-8">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-900/60">
          <div>
            <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
              <User className="w-5 h-5 text-indigo-400" />
              {isEditing ? 'Edit Contact Details' : 'Create New Contact'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">Fill in contact information, company, tags & avatar</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-semibold">
              {errorMsg}
            </div>
          )}

          {duplicateWarning && (
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-400 text-sm">
                <AlertTriangle className="w-4 h-4" /> Potential Duplicate Contact Detected
              </div>
              <p>
                A contact named <strong>{duplicateWarning.firstName} {duplicateWarning.lastName}</strong> already has matching details ({duplicateWarning.email || duplicateWarning.phone}).
              </p>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    const parsedTags = formData.tagsString.split(',').map(t => t.trim()).filter(Boolean);
                    onSave({ ...formData, tags: parsedTags, socials: { linkedin: formData.linkedin, twitter: formData.twitter, github: formData.github } });
                  }}
                  className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold"
                >
                  Save Anyway (Ignore Duplicate)
                </button>
                <button
                  type="button"
                  onClick={() => setDuplicateWarning(null)}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold"
                >
                  Cancel & Review
                </button>
              </div>
            </div>
          )}

          {/* Section 1: Avatar Selector */}
          <div className="space-y-3">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Contact Avatar Photo
            </label>
            <div className="flex items-center gap-4">
              <img
                src={formData.avatar}
                alt="Selected Avatar"
                className="w-16 h-16 rounded-2xl object-cover ring-2 ring-indigo-500/40 bg-slate-900"
              />
              <div className="space-y-2 flex-1">
                <div className="flex items-center gap-2">
                  <label className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 cursor-pointer border border-slate-700 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-indigo-400" /> Upload Image
                    <input type="file" accept="image/*" onChange={handleAvatarFile} className="hidden" />
                  </label>
                  <span className="text-[11px] text-slate-500">or pick preset avatar:</span>
                </div>

                {/* Preset Avatars Row */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {PRESET_AVATARS.map((url, index) => (
                    <img
                      key={index}
                      src={url}
                      alt={`Preset ${index}`}
                      onClick={() => setFormData(prev => ({ ...prev, avatar: url }))}
                      className={`w-9 h-9 rounded-xl object-cover cursor-pointer transition ${
                        formData.avatar === url ? 'ring-2 ring-indigo-500 scale-105' : 'opacity-70 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Name & Favorite */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                First Name *
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="e.g. Sarah"
                className="w-full px-3.5 py-2 text-sm rounded-xl glass-input"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="e.g. Jenkins"
                className="w-full px-3.5 py-2 text-sm rounded-xl glass-input"
              />
            </div>
          </div>

          {/* Favorite & Category Selection */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3.5 py-2 text-sm rounded-xl glass-input text-white"
              >
                {categories.map(cat => {
                  const cid = cat._id || cat.id;
                  return (
                    <option key={cid} value={cid} className="bg-slate-900">
                      {cat.name}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="pt-5">
              <label className="inline-flex items-center gap-2 cursor-pointer p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 w-full">
                <input
                  type="checkbox"
                  name="isFavorite"
                  checked={formData.isFavorite}
                  onChange={handleChange}
                  className="w-4 h-4 rounded text-amber-500 focus:ring-amber-500 bg-slate-800 border-slate-700"
                />
                <span className="text-xs font-semibold text-white flex items-center gap-1.5">
                  <Star className={`w-4 h-4 ${formData.isFavorite ? 'text-amber-400 fill-amber-400' : 'text-slate-400'}`} />
                  Mark as Favorite Contact
                </span>
              </label>
            </div>
          </div>

          {/* Section 3: Contact Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-indigo-400" /> Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="sarah.j@company.com"
                className="w-full px-3.5 py-2 text-sm rounded-xl glass-input"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-emerald-400" /> Primary Phone
              </label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className="w-full px-3.5 py-2 text-sm rounded-xl glass-input"
              />
            </div>
          </div>

          {/* Work Phone & Company */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Work Phone
              </label>
              <input
                type="text"
                name="workPhone"
                value={formData.workPhone}
                onChange={handleChange}
                placeholder="+1 (555) 111-2222"
                className="w-full px-3.5 py-2 text-sm rounded-xl glass-input"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Company Name
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Apex Technologies"
                className="w-full px-3.5 py-2 text-sm rounded-xl glass-input"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Job Title
              </label>
              <input
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                placeholder="Senior Architect"
                className="w-full px-3.5 py-2 text-sm rounded-xl glass-input"
              />
            </div>
          </div>

          {/* Address, Birthday & Tags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="100 Market St, San Francisco"
                className="w-full px-3.5 py-2 text-sm rounded-xl glass-input"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Birthday
              </label>
              <input
                type="date"
                name="birthday"
                value={formData.birthday}
                onChange={handleChange}
                className="w-full px-3.5 py-2 text-sm rounded-xl glass-input text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
              <Tag className="w-3.5 h-3.5 text-purple-400" /> Tags (comma separated)
            </label>
            <input
              type="text"
              name="tagsString"
              value={formData.tagsString}
              onChange={handleChange}
              placeholder="Engineering, Client, VIP"
              className="w-full px-3.5 py-2 text-sm rounded-xl glass-input"
            />
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1 flex items-center gap-1">
              <FileText className="w-3.5 h-3.5 text-amber-400" /> Notes & Preferences
            </label>
            <textarea
              name="notes"
              rows="3"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Additional background notes, key projects..."
              className="w-full px-3.5 py-2 text-sm rounded-xl glass-input"
            ></textarea>
          </div>

          {/* Social Profiles */}
          <div className="space-y-2 border-t border-slate-800 pt-3">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
              Social Profiles (Optional)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="url"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                placeholder="LinkedIn URL"
                className="px-3 py-1.5 text-xs rounded-xl glass-input"
              />
              <input
                type="url"
                name="twitter"
                value={formData.twitter}
                onChange={handleChange}
                placeholder="Twitter URL"
                className="px-3 py-1.5 text-xs rounded-xl glass-input"
              />
              <input
                type="url"
                name="github"
                value={formData.github}
                onChange={handleChange}
                placeholder="GitHub URL"
                className="px-3 py-1.5 text-xs rounded-xl glass-input"
              />
            </div>
          </div>

          {/* Modal Footer Buttons */}
          <div className="flex items-center justify-end gap-3 border-t border-slate-800 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="gradient-btn px-5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5"
            >
              <Check className="w-4 h-4" /> Save Contact
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
