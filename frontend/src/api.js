
const API_URL = (import.meta.env.VITE_API_URL || "")
  .trim()
  .replace(/\/+$/, "")
  .replace(/\/api$/i, "");

const BASE = API_URL ? `${API_URL}/api` : "/api";

// Get authentication token
function authHeaders() {
  const token = localStorage.getItem("token");

  return token
    ? { Authorization: `Bearer ${token}` }
    : {};
}

// Handle API responses
async function handle(res) {
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(
      data.error || `Request failed (${res.status})`
    );
  }

  return data;
}

// API functions
export const api = {
  // GET request
  get: (path) =>
    fetch(`${BASE}${path}`, {
      method: "GET",
      headers: {
        ...authHeaders(),
      },
    }).then(handle),

  // POST request
  post: (path, body) =>
    fetch(`${BASE}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders(),
      },
      body: JSON.stringify(body),
    }).then(handle),

  // PATCH request
  patch: (path, body) =>
    fetch(`${BASE}${path}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        ...authHeaders(),
      },
      body: JSON.stringify(body || {}),
    }).then(handle),

  // DELETE request
  delete: (path) =>
    fetch(`${BASE}${path}`, {
      method: "DELETE",
      headers: {
        ...authHeaders(),
      },
    }).then(handle),
};
