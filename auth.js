/* ===========================
   Mock Authentication Utilities
   =========================== */

const AUTH_KEY = 'msg_academy_auth';
const USERS_KEY = 'msg_academy_users';

// Initialize with a demo user
function initDemoData() {
  const users = getUsers();
  if (users.length === 0) {
    const demoUser = {
      id: '1',
      name: 'Demo Student',
      email: 'demo@msgacademy.com',
      password: 'demo123',
      joinedDate: '2025-12-01',
      avatar: 'DS',
    };
    saveUsers([demoUser]);
  }
}

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function signup(name, email, password) {
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    return { success: false, error: 'An account with this email already exists.' };
  }

  const newUser = {
    id: String(Date.now()),
    name,
    email,
    password,
    joinedDate: new Date().toISOString().split('T')[0],
    avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2),
  };

  users.push(newUser);
  saveUsers(users);

  const { password: _, ...safeUser } = newUser;
  localStorage.setItem(AUTH_KEY, JSON.stringify(safeUser));

  return { success: true, user: safeUser };
}

export function login(email, password) {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    return { success: false, error: 'Invalid email or password.' };
  }

  const { password: _, ...safeUser } = user;
  localStorage.setItem(AUTH_KEY, JSON.stringify(safeUser));

  return { success: true, user: safeUser };
}

export function logout() {
  localStorage.removeItem(AUTH_KEY);
}

export function getCurrentUser() {
  try {
    const data = localStorage.getItem(AUTH_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return getCurrentUser() !== null;
}

// Initialize demo data on load
initDemoData();
