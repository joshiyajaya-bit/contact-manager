import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  initStorage, 
  getAuthToken, 
  getCurrentUser, 
  saveCurrentUser,
  logoutUser,
  resetToDefaults,
  getContacts,
  getCategories,
  getTrash,
  saveContacts,
  saveCategories,
  createCategory,
  updateCategory,
  deleteCategory
} from './services/storageService';

import { 
  apiGetContacts, 
  apiCreateContact, 
  apiUpdateContact, 
  apiToggleFavorite, 
  apiSoftDeleteContact, 
  apiGetTrash, 
  apiRestoreContact, 
  apiGetCategories, 
  apiCreateCategory, 
  apiUpdateCategory,
  apiDeleteCategory,
  apiGetUsers,
  apiCreateUser,
  apiUpdateUser,
  apiDeleteUser
} from './services/api';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import ContactsView from './components/ContactsView';
import ContactDetailModal from './components/ContactDetailModal';
import ContactFormModal from './components/ContactFormModal';
import CategoryModal from './components/CategoryModal';
import ImportExportModal from './components/ImportExportModal';
import LoginPage from './components/LoginPage';
import ProfileView from './components/ProfileView';
import RecycleBinView from './components/RecycleBinView';
import UsersView from './components/UsersView';
import UserFormModal from './components/UserFormModal';

export default function App() {
  const [token, setToken] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [trash, setTrash] = useState([]);
  const [users, setUsers] = useState([]);

  // Navigation State
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Modals
  const [selectedContactDetail, setSelectedContactDetail] = useState(null);
  const [contactToEdit, setContactToEdit] = useState(null);
  const [showAddEditModal, setShowAddEditModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showImportExportModal, setShowImportExportModal] = useState(false);

  // User Modals
  const [showUserModal, setShowUserModal] = useState(false);
  const [userToEdit, setUserToEdit] = useState(null);

  useEffect(() => {
    initStorage();
    const storedToken = getAuthToken();
    const storedUser = getCurrentUser();

    if (storedToken && storedUser) {
      setToken(storedToken);
      setCurrentUser(storedUser);
      loadMernData();
    }
  }, []);

  const loadMernData = async () => {
    try {
      let c = await apiGetContacts();
      if (!Array.isArray(c) || c.length === 0) {
        c = getContacts();
      } else {
        saveContacts(c);
      }
      setContacts(c);

      let cat = await apiGetCategories();
      if (!Array.isArray(cat) || cat.length === 0) {
        cat = getCategories();
      } else {
        saveCategories(cat);
      }
      const normalizedCats = cat.map(item => ({
        ...item,
        id: item.id || item._id,
        _id: item._id || item.id
      }));
      setCategories(normalizedCats);

      const t = await apiGetTrash();
      setTrash(Array.isArray(t) ? t : getTrash());

      const u = await apiGetUsers();
      setUsers(Array.isArray(u) ? u : []);
    } catch (e) {
      console.warn('API sync fallback to LocalStorage:', e);
      setContacts(getContacts());
      setCategories(getCategories());
      setTrash(getTrash());
    }
  };

  const handleLoginSuccess = (userObj, jwtToken) => {
    setCurrentUser(userObj);
    setToken(jwtToken);
    localStorage.setItem('contacthub_jwt_token', jwtToken);
    loadMernData();
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
  };

  const handleLogout = () => {
    logoutUser();
    setToken(null);
    setCurrentUser(null);
  };

  const handleResetData = () => {
    if (window.confirm('Reset demo contacts & categories back to initial state?')) {
      resetToDefaults();
      setCurrentUser(getCurrentUser());
      setToken(getAuthToken());
      loadMernData();
      setActiveTab('dashboard');
    }
  };

  // Contacts REST Handlers
  const handleSaveContact = async (payload) => {
    try {
      if (contactToEdit) {
        const targetId = contactToEdit._id || contactToEdit.id;
        try {
          await apiUpdateContact(targetId, payload);
        } catch (apiErr) {
          updateContact(targetId, payload);
        }
      } else {
        try {
          const res = await apiCreateContact(payload);
          if (res && res.contact) {
            setContacts(prev => [res.contact, ...prev]);
            saveContacts([res.contact, ...contacts]);
          } else {
            const { contact } = createContact(payload);
            setContacts(prev => [contact, ...prev]);
          }
        } catch (apiErr) {
          const { contact } = createContact(payload);
          setContacts(prev => [contact, ...prev]);
        }
        confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
      }
    } catch (err) {
      console.error('Error saving contact:', err);
      const { contact } = createContact(payload);
      setContacts(prev => [contact, ...prev]);
    }
    await loadMernData();
    setShowAddEditModal(false);
    setContactToEdit(null);
  };

  const handleDeleteContact = async (id) => {
    await apiSoftDeleteContact(id);
    await loadMernData();
    if (selectedContactDetail && (selectedContactDetail.id === id || selectedContactDetail._id === id)) {
      setSelectedContactDetail(null);
    }
  };

  const handleToggleFavorite = async (id) => {
    await apiToggleFavorite(id);
    await loadMernData();
  };

  // Category REST Handlers
  const handleCreateCategory = async (catData) => {
    try {
      const res = await apiCreateCategory(catData);
      if (res && res.category) {
        setCategories(prev => [...prev, res.category]);
        saveCategories([...categories, res.category]);
      } else {
        const localCat = createCategory(catData);
        setCategories(prev => [...prev, localCat]);
      }
    } catch (err) {
      const localCat = createCategory(catData);
      setCategories(prev => [...prev, localCat]);
    }
    await loadMernData();
  };

  const handleUpdateCategory = async (id, catData) => {
    try {
      const res = await apiUpdateCategory(id, catData);
      if (res && res.category) {
        setCategories(prev => prev.map(c => ((c._id || c.id) === id ? res.category : c)));
      } else {
        updateCategory(id, catData);
      }
    } catch (err) {
      updateCategory(id, catData);
    }
    await loadMernData();
  };

  const handleDeleteCategory = async (id) => {
    try {
      await apiDeleteCategory(id);
      deleteCategory(id);
      setCategories(prev => prev.filter(c => (c._id || c.id) !== id));
    } catch (err) {
      deleteCategory(id);
      setCategories(prev => prev.filter(c => (c._id || c.id) !== id));
    }
    await loadMernData();
  };

  const handleImportContacts = async (importedList) => {
    for (const c of importedList) {
      await apiCreateContact(c);
    }
    await loadMernData();
    confetti({ particleCount: 70, spread: 70, origin: { y: 0.5 } });
  };

  const handleRestoreFromTrash = async (id) => {
    await apiRestoreContact(id);
    await loadMernData();
  };

  const handleSaveProfile = (updatedUser) => {
    const newObj = { ...currentUser, ...updatedUser };
    saveCurrentUser(newObj);
    setCurrentUser(newObj);
  };

  // Users REST Handlers
  const handleSaveUser = async (userData, editId) => {
    if (editId) {
      await apiUpdateUser(editId, userData);
    } else {
      await apiCreateUser(userData);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    }
    await loadMernData();
    setShowUserModal(false);
    setUserToEdit(null);
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to remove this user from MongoDB?')) {
      await apiDeleteUser(id);
      await loadMernData();
    }
  };

  const handleQuickAddDemoUser = async () => {
    const randomId = Math.floor(Math.random() * 1000);
    const demoPayload = {
      name: `Team Member ${randomId}`,
      email: `member${randomId}@contacthub.com`,
      password: 'password123',
      company: 'Apex Digital Solutions',
      title: 'Senior Specialist',
      role: 'Member',
      status: 'Active',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80'
    };
    await apiCreateUser(demoPayload);
    await loadMernData();
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } });
  };

  // If unauthenticated, display full-page LoginPage
  if (!token || !currentUser) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  const favoritesCount = contacts.filter(c => c.isFavorite).length;

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col font-sans">
      
      <Navbar
        user={currentUser}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenAddModal={() => { setContactToEdit(null); setShowAddEditModal(true); }}
        onSelectTab={(tab) => { setActiveTab(tab); setSelectedCategory(null); }}
        onLogout={handleLogout}
        onResetData={handleResetData}
        activeTab={activeTab}
      />

      <div className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8 flex flex-col lg:flex-row gap-6">
        
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          totalContactsCount={contacts.length}
          favoritesCount={favoritesCount}
          trashCount={trash.length}
          usersCount={users.length}
          onOpenImportExportModal={() => setShowImportExportModal(true)}
          onOpenCategoryModal={() => setShowCategoryModal(true)}
        />

        <main className="flex-1 min-w-0">
          
          {activeTab === 'dashboard' && (
            <DashboardView
              contacts={contacts}
              categories={categories}
              trashCount={trash.length}
              onOpenAddModal={() => { setContactToEdit(null); setShowAddEditModal(true); }}
              onOpenImportExportModal={() => setShowImportExportModal(true)}
              onSelectTab={setActiveTab}
              onSelectCategory={setSelectedCategory}
              onSelectContact={(c) => setSelectedContactDetail(c)}
            />
          )}

          {activeTab === 'contacts' && (
            <ContactsView
              contacts={contacts}
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onOpenAddModal={() => { setContactToEdit(null); setShowAddEditModal(true); }}
              onSelectContact={(c) => setSelectedContactDetail(c)}
              onEditContact={(c) => { setContactToEdit(c); setShowAddEditModal(true); }}
              onDeleteContact={handleDeleteContact}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeTab === 'favorites' && (
            <ContactsView
              contacts={contacts}
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onOpenAddModal={() => { setContactToEdit(null); setShowAddEditModal(true); }}
              onSelectContact={(c) => setSelectedContactDetail(c)}
              onEditContact={(c) => { setContactToEdit(c); setShowAddEditModal(true); }}
              onDeleteContact={handleDeleteContact}
              onToggleFavorite={handleToggleFavorite}
              isFavoritesOnly={true}
            />
          )}

          {activeTab === 'users' && (
            <UsersView
              users={users}
              onOpenAddUserModal={() => { setUserToEdit(null); setShowUserModal(true); }}
              onEditUser={(u) => { setUserToEdit(u); setShowUserModal(true); }}
              onDeleteUser={handleDeleteUser}
              onQuickAddDemoUser={handleQuickAddDemoUser}
            />
          )}

          {activeTab === 'trash' && (
            <RecycleBinView
              trashContacts={trash}
              onRestoreContact={handleRestoreFromTrash}
              onPermanentDelete={handleDeleteContact}
              onEmptyTrash={() => setTrash([])}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              user={currentUser}
              onSaveProfile={handleSaveProfile}
              onResetData={handleResetData}
            />
          )}

        </main>
      </div>

      {selectedContactDetail && (
        <ContactDetailModal
          contact={selectedContactDetail}
          categories={categories}
          onClose={() => setSelectedContactDetail(null)}
          onEdit={(c) => { setSelectedContactDetail(null); setContactToEdit(c); setShowAddEditModal(true); }}
          onDelete={(id) => { handleDeleteContact(id); setSelectedContactDetail(null); }}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {showAddEditModal && (
        <ContactFormModal
          contactToEdit={contactToEdit}
          categories={categories}
          existingContacts={contacts}
          onClose={() => { setShowAddEditModal(false); setContactToEdit(null); }}
          onSave={handleSaveContact}
        />
      )}

      {showUserModal && (
        <UserFormModal
          userToEdit={userToEdit}
          onClose={() => { setShowUserModal(false); setUserToEdit(null); }}
          onSave={handleSaveUser}
        />
      )}

      {showCategoryModal && (
        <CategoryModal
          categories={categories}
          onClose={() => setShowCategoryModal(false)}
          onCreateCategory={handleCreateCategory}
          onUpdateCategory={handleUpdateCategory}
          onDeleteCategory={handleDeleteCategory}
        />
      )}

      {showImportExportModal && (
        <ImportExportModal
          contacts={contacts}
          onClose={() => setShowImportExportModal(false)}
          onImportContacts={handleImportContacts}
        />
      )}

    </div>
  );
}
