import axios from 'axios';

export const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:3333'
).replace(/\/$/, '');

export const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

export async function apiFetch<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...init.headers,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${text}`);
  }

  return res.json() as Promise<T>;
}
