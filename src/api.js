// src/api.js
// Wrapper helper to call the fake API and to handle auth (login/register + authFetch + logout)
export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";

async function handleResponse(res) {
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    let err = text;
    try {
      const json = JSON.parse(text);
      err = json.error || JSON.stringify(json);
    } catch (_) {}
    throw new Error(`API error ${res.status}: ${err}`);
  }
  return res.json().catch(() => ({}));
}

export async function fetchJSON(path, opts = {}) {
  const res = await fetch(`${API_BASE}/${path}`, opts);
  return handleResponse(res);
}

// Auth helpers
export async function login(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  const data = await handleResponse(res);
  // salva token e usuário
  localStorage.setItem("smartdash:token", data.token);
  localStorage.setItem("smartdash:user", JSON.stringify(data.user));
  return data;
}

export async function register({ user, email, password, role }) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user, email, password, role })
  });
  const data = await handleResponse(res);
  localStorage.setItem("smartdash:token", data.token);
  localStorage.setItem("smartdash:user", JSON.stringify(data.user));
  return data;
}

// fetch wrapper that injects Bearer token if present
export async function authFetch(path, opts = {}) {
  const token = localStorage.getItem("smartdash:token");
  const headers = { ...(opts.headers || {}) };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}/${path}`, { ...opts, headers });
  return handleResponse(res);
}

// Logout server-side: call POST /auth/logout with Bearer token
export async function authLogout() {
  const token = localStorage.getItem("smartdash:token");
  if (!token) return {};
  const res = await fetch(`${API_BASE}/auth/logout`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` }
  });
  return handleResponse(res);
}

// helper: logout (frontend-side)
export function logoutLocal() {
  localStorage.removeItem("smartdash:token");
  localStorage.removeItem("smartdash:user");
}