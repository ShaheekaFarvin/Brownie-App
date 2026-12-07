const BASE = import.meta.env.VITE_API_URL || '/api';
export const getToken = () => localStorage.getItem('token');
export async function api(path, { method = 'GET', body, auth = false } = {}) {
  const headers = {};
  if (body) headers['Content-Type'] = 'application/json';
  if (auth && getToken()) headers.Authorization = `Bearer ${getToken()}`;
  const res = await fetch(BASE + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}
export const lkr = (n) => 'LKR ' + Number(n || 0).toLocaleString('en-LK');
