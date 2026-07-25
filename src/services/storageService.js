import { DEFAULT_USER, DEFAULT_CATEGORIES, DEFAULT_CONTACTS } from '../data/initialData';

const KEYS = {
  USER: 'contacthub_user',
  TOKEN: 'contacthub_jwt_token',
  CONTACTS: 'contacthub_contacts',
  CATEGORIES: 'contacthub_categories',
  TRASH: 'contacthub_trash',
  SETTINGS: 'contacthub_settings'
};

// Initialize default storage data if missing
export const initStorage = () => {
  if (!localStorage.getItem(KEYS.CATEGORIES)) {
    localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
  }
  if (!localStorage.getItem(KEYS.CONTACTS)) {
    localStorage.setItem(KEYS.CONTACTS, JSON.stringify(DEFAULT_CONTACTS));
  }
  if (!localStorage.getItem(KEYS.TRASH)) {
    localStorage.setItem(KEYS.TRASH, JSON.stringify([]));
  }
};

// --- AUTHENTICATION SERVICE ---
export const getAuthToken = () => localStorage.getItem(KEYS.TOKEN);
export const getCurrentUser = () => {
  try {
    const raw = localStorage.getItem(KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return DEFAULT_USER;
  }
};

export const saveCurrentUser = (user) => {
  localStorage.setItem(KEYS.USER, JSON.stringify(user));
};

export const loginUser = (email, password) => {
  // Simulate backend login validation
  const storedUser = getCurrentUser();
  if (!email || !password) {
    throw new Error('Please enter both email and password.');
  }

  if (email.toLowerCase() === 'demo@contacthub.com' || (storedUser && storedUser.email.toLowerCase() === email.toLowerCase())) {
    const token = `mock_jwt_header.${btoa(email)}.${Date.now()}`;
    localStorage.setItem(KEYS.TOKEN, token);
    const userToSave = storedUser || DEFAULT_USER;
    saveCurrentUser(userToSave);
    return { user: userToSave, token };
  } else {
    // For any new email registered dynamically
    const registeredUsers = JSON.parse(localStorage.getItem('contacthub_all_users') || '[]');
    const match = registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (match && match.password === password) {
      const token = `mock_jwt_header.${btoa(email)}.${Date.now()}`;
      localStorage.setItem(KEYS.TOKEN, token);
      saveCurrentUser(match);
      return { user: match, token };
    }
    throw new Error('Invalid email or password credentials.');
  }
};

export const registerUser = (userData) => {
  if (!userData.name || !userData.email || !userData.password) {
    throw new Error('All required fields must be completed.');
  }
  const registeredUsers = JSON.parse(localStorage.getItem('contacthub_all_users') || '[]');
  const existing = registeredUsers.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
  if (existing || userData.email.toLowerCase() === 'demo@contacthub.com') {
    throw new Error('A user account with this email address already exists.');
  }

  const newUser = {
    id: `usr_${Date.now()}`,
    name: userData.name,
    email: userData.email,
    password: userData.password,
    company: userData.company || 'Personal Account',
    title: userData.title || 'Member',
    phone: userData.phone || '',
    avatar: userData.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    joinedDate: new Date().toISOString().split('T')[0]
  };

  registeredUsers.push(newUser);
  localStorage.setItem('contacthub_all_users', JSON.stringify(registeredUsers));

  const token = `mock_jwt_header.${btoa(newUser.email)}.${Date.now()}`;
  localStorage.setItem(KEYS.TOKEN, token);
  saveCurrentUser(newUser);

  return { user: newUser, token };
};

export const logoutUser = () => {
  localStorage.removeItem(KEYS.TOKEN);
  localStorage.removeItem(KEYS.USER);
};

// --- CONTACTS CRUD ---
export const getContacts = () => {
  try {
    const raw = localStorage.getItem(KEYS.CONTACTS);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(KEYS.CONTACTS, JSON.stringify(DEFAULT_CONTACTS));
      return DEFAULT_CONTACTS;
    }
    return parsed;
  } catch (e) {
    return DEFAULT_CONTACTS;
  }
};

export const saveContacts = (contacts) => {
  localStorage.setItem(KEYS.CONTACTS, JSON.stringify(contacts));
};

export const createContact = (contactData) => {
  const contacts = getContacts();
  
  // Duplicate email / phone warning check
  const duplicate = contacts.find(c => 
    (c.email && contactData.email && c.email.toLowerCase() === contactData.email.toLowerCase()) ||
    (c.phone && contactData.phone && c.phone.replace(/\D/g,'') === contactData.phone.replace(/\D/g,''))
  );

  const newContact = {
    id: `cnt_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    firstName: contactData.firstName || '',
    lastName: contactData.lastName || '',
    email: contactData.email || '',
    phone: contactData.phone || '',
    workPhone: contactData.workPhone || '',
    company: contactData.company || '',
    jobTitle: contactData.jobTitle || '',
    category: contactData.category || 'cat_work',
    isFavorite: contactData.isFavorite || false,
    avatar: contactData.avatar || '',
    address: contactData.address || '',
    birthday: contactData.birthday || '',
    notes: contactData.notes || '',
    tags: contactData.tags || [],
    socials: contactData.socials || { linkedin: '', twitter: '', github: '' },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  contacts.unshift(newContact);
  saveContacts(contacts);
  return { contact: newContact, duplicateFound: duplicate };
};

export const updateContact = (id, updatedFields) => {
  const contacts = getContacts();
  const index = contacts.findIndex(c => c.id === id);
  if (index === -1) throw new Error('Contact not found');

  const updatedContact = {
    ...contacts[index],
    ...updatedFields,
    updatedAt: new Date().toISOString()
  };

  contacts[index] = updatedContact;
  saveContacts(contacts);
  return updatedContact;
};

export const toggleFavoriteContact = (id) => {
  const contacts = getContacts();
  const index = contacts.findIndex(c => c.id === id);
  if (index !== -1) {
    contacts[index].isFavorite = !contacts[index].isFavorite;
    contacts[index].updatedAt = new Date().toISOString();
    saveContacts(contacts);
    return contacts[index];
  }
  return null;
};

export const softDeleteContact = (id) => {
  const contacts = getContacts();
  const index = contacts.findIndex(c => c.id === id);
  if (index !== -1) {
    const [deleted] = contacts.splice(index, 1);
    saveContacts(contacts);

    // Save to Trash
    const trash = getTrash();
    trash.unshift({ ...deleted, deletedAt: new Date().toISOString() });
    localStorage.setItem(KEYS.TRASH, JSON.stringify(trash));
    return deleted;
  }
  return null;
};

export const getTrash = () => {
  try {
    const raw = localStorage.getItem(KEYS.TRASH);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
};

export const restoreFromTrash = (id) => {
  const trash = getTrash();
  const index = trash.findIndex(t => t.id === id);
  if (index !== -1) {
    const [restored] = trash.splice(index, 1);
    delete restored.deletedAt;
    localStorage.setItem(KEYS.TRASH, JSON.stringify(trash));

    const contacts = getContacts();
    contacts.unshift(restored);
    saveContacts(contacts);
    return restored;
  }
  return null;
};

export const emptyTrash = () => {
  localStorage.setItem(KEYS.TRASH, JSON.stringify([]));
};

export const permanentlyDeleteContact = (id) => {
  const trash = getTrash();
  const updated = trash.filter(t => t.id !== id);
  localStorage.setItem(KEYS.TRASH, JSON.stringify(updated));
};

// --- CATEGORIES ---
export const getCategories = () => {
  try {
    const raw = localStorage.getItem(KEYS.CATEGORIES);
    const parsed = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
      return DEFAULT_CATEGORIES;
    }
    return parsed;
  } catch (e) {
    return DEFAULT_CATEGORIES;
  }
};

export const saveCategories = (categories) => {
  localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(categories));
};

export const createCategory = (categoryData) => {
  const categories = getCategories();
  const newCat = {
    id: `cat_${Date.now()}`,
    name: categoryData.name,
    color: categoryData.color || '#3b82f6',
    icon: categoryData.icon || 'Folder',
    description: categoryData.description || ''
  };
  categories.push(newCat);
  saveCategories(categories);
  return newCat;
};

export const updateCategory = (id, fields) => {
  const categories = getCategories();
  const index = categories.findIndex(c => c.id === id);
  if (index !== -1) {
    categories[index] = { ...categories[index], ...fields };
    saveCategories(categories);
    return categories[index];
  }
  return null;
};

export const deleteCategory = (id) => {
  const categories = getCategories().filter(c => c.id !== id);
  saveCategories(categories);
};

// Reset system data back to default initial state
export const resetToDefaults = () => {
  localStorage.setItem(KEYS.USER, JSON.stringify(DEFAULT_USER));
  localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
  localStorage.setItem(KEYS.CONTACTS, JSON.stringify(DEFAULT_CONTACTS));
  localStorage.setItem(KEYS.TRASH, JSON.stringify([]));
  localStorage.setItem(KEYS.TOKEN, 'mock_jwt_demo_token');
};
