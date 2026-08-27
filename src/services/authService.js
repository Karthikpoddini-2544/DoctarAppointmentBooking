/**
 * DEMO AUTHENTICATION SERVICE
 *
 * This project intentionally uses simple demo authentication backed by
 * localStorage. No real passwords are stored — this is NOT secure and is
 * only meant for a college demonstration.
 *
 * The API surface mirrors what a real auth provider (Firebase / Supabase)
 * would expose, so the architecture can be upgraded later without touching
 * the UI components.
 */

const USERS_KEY = 'book_a_doctor_users';
const SESSION_KEY = 'book_a_doctor_session';

const ADMIN_ACCOUNT = {
  id: 'admin-1',
  fullName: 'Admin',
  email: 'admin@bookadoctor.com',
  password: 'admin123',
  role: 'admin',
};

const DEMO_ACCOUNTS = [
  ADMIN_ACCOUNT,
  {
    id: 'user-demo',
    fullName: 'Demo Patient',
    email: 'demo@bookadoctor.com',
    password: 'demo123',
    role: 'patient',
    phone: '9876543210',
  },
  {
    id: 'doctor-priya',
    fullName: 'Dr. Priya Sharma',
    email: 'doctor@bookadoctor.com',
    password: 'doctor123',
    role: 'doctor',
    doctorId: 'dr-priya-sharma',
  },
];

const readUsers = () => {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const users = raw ? JSON.parse(raw) : [];
    return [...users, ...DEMO_ACCOUNTS];
  } catch {
    return DEMO_ACCOUNTS;
  }
};

const writeUsers = (users) => {
  const stored = users.filter((u) => !DEMO_ACCOUNTS.some((d) => d.id === u.id));
  localStorage.setItem(USERS_KEY, JSON.stringify(stored));
};

const publicUser = (user) => ({
  id: user.id,
  fullName: user.fullName,
  email: user.email,
  role: user.role,
  phone: user.phone || '',
  doctorId: user.doctorId || '',
});

export const getSession = () => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const registerUser = ({ fullName, email, phone, password, role }) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = readUsers();
      const emailLower = String(email || '').trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === emailLower)) {
        reject(new Error('An account with this email already exists.'));
        return;
      }
      const newUser = {
        id: `user-${Date.now()}`,
        fullName: String(fullName || '').trim(),
        email: emailLower,
        phone: String(phone || '').trim(),
        password: String(password || ''),
        role: role === 'doctor' ? 'doctor' : 'patient',
      };
      writeUsers([...users, newUser]);
      const session = publicUser(newUser);
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      resolve(session);
    }, 500);
  });
};

export const loginUser = ({ email, password }) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = readUsers();
      const emailLower = String(email || '').trim().toLowerCase();
      const user = users.find((u) => u.email.toLowerCase() === emailLower);
      if (!user || user.password !== String(password || '')) {
        reject(new Error('Invalid email or password.'));
        return;
      }
      const session = publicUser(user);
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      resolve(session);
    }, 500);
  });
};

export const logoutUser = () => {
  localStorage.removeItem(SESSION_KEY);
};

export const updateProfile = (updates) => {
  const session = getSession();
  if (!session) return null;
  const next = { ...session, ...updates };
  localStorage.setItem(SESSION_KEY, JSON.stringify(next));

  const users = readUsers();
  const index = users.findIndex((u) => u.id === next.id);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    writeUsers(users);
  }
  return next;
};
