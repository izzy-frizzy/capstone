const BASE = import.meta.env.VITE_BASE_URL;

// The login (token + user details) is saved in the browser so it is available instantly on reload.
export const getToken = () => localStorage.getItem('token');
export const getUser = () => {
  try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
};
export const saveSession = ({ token, user }) => {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};
export const clearSession = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Fetch wrapper: attaches the JWT. A failed request throws, so the code after it doesn't run.
export async function api(path, { method = 'GET', body } = {}) {
  const token = getToken();
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  // A saved login the server no longer accepts (expired): clear it and go to the login page
  if (res.status === 401 && token) {
    clearSession();
    window.location.href = '/login';
  }
  if (!res.ok) throw new Error(data.message);
  return data;
}