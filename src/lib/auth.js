export const SESSION_KEY = 'agriporter_session';

export const USERS = [
  {
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    displayName: 'Administrator',
  },
  {
    username: 'agent',
    password: 'agent123',
    role: 'agent',
    displayName: 'Agency Staff',
  },
];

export function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    const user = USERS.find((u) => u.username === session.username);
    if (!user) return null;
    return {
      username: user.username,
      role: user.role,
      displayName: user.displayName,
    };
  } catch {
    return null;
  }
}

export function saveSession(user) {
  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ username: user.username, loggedInAt: new Date().toISOString() }),
  );
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

export function authenticate(username, password) {
  const user = USERS.find(
    (u) => u.username === username.trim().toLowerCase() && u.password === password,
  );
  if (!user) return null;
  return {
    username: user.username,
    role: user.role,
    displayName: user.displayName,
  };
}
