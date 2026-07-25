const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const getHeaders = () => {
  const token = localStorage.getItem('contacthub_jwt_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};

export const apiLogin = async (email, password) => {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Login failed.');
  return data;
};

export const apiRegister = async (userData) => {
  const res = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Registration failed.');
  return data;
};

export const apiGetMe = async () => {
  const res = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: getHeaders()
  });
  return await res.json();
};

export const apiGetContacts = async () => {
  const res = await fetch(`${API_BASE_URL}/contacts`, {
    headers: getHeaders()
  });
  const data = await res.json();
  return data.contacts || [];
};

export const apiCreateContact = async (contactData) => {
  const res = await fetch(`${API_BASE_URL}/contacts`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(contactData)
  });
  return await res.json();
};

export const apiUpdateContact = async (id, contactData) => {
  const res = await fetch(`${API_BASE_URL}/contacts/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(contactData)
  });
  return await res.json();
};

export const apiToggleFavorite = async (id) => {
  const res = await fetch(`${API_BASE_URL}/contacts/${id}/favorite`, {
    method: 'PATCH',
    headers: getHeaders()
  });
  return await res.json();
};

export const apiSoftDeleteContact = async (id) => {
  const res = await fetch(`${API_BASE_URL}/contacts/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
  return await res.json();
};

export const apiGetTrash = async () => {
  const res = await fetch(`${API_BASE_URL}/contacts/trash`, {
    headers: getHeaders()
  });
  const data = await res.json();
  return data.contacts || [];
};

export const apiRestoreContact = async (id) => {
  const res = await fetch(`${API_BASE_URL}/contacts/${id}/restore`, {
    method: 'POST',
    headers: getHeaders()
  });
  return await res.json();
};

export const apiGetCategories = async () => {
  const res = await fetch(`${API_BASE_URL}/categories`, {
    headers: getHeaders()
  });
  const data = await res.json();
  return data.categories || [];
};

export const apiCreateCategory = async (catData) => {
  const res = await fetch(`${API_BASE_URL}/categories`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(catData)
  });
  return await res.json();
};

export const apiUpdateCategory = async (id, catData) => {
  const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(catData)
  });
  return await res.json();
};

export const apiDeleteCategory = async (id) => {
  const res = await fetch(`${API_BASE_URL}/categories/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
  return await res.json();
};

// Users REST API Methods
export const apiGetUsers = async () => {
  const res = await fetch(`${API_BASE_URL}/users`, {
    headers: getHeaders()
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to fetch users.');
  return data.users || [];
};

export const apiCreateUser = async (userData) => {
  const res = await fetch(`${API_BASE_URL}/users`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(userData)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to create user.');
  return data;
};

export const apiUpdateUser = async (id, userData) => {
  const res = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(userData)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to update user.');
  return data;
};

export const apiDeleteUser = async (id) => {
  const res = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to delete user.');
  return data;
};
