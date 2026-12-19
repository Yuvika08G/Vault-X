const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const USER_KEY = "vaultx_user";

export const CATEGORIES = ["Identity", "Education", "Medical", "Insurance", "Certificates", "Work", "Other"];

export function getUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
}

export function saveUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearUser() {
  localStorage.removeItem(USER_KEY);
}

export async function api(path, options = {}) {
  const user = getUser();
  const headers = { ...(options.headers || {}) };
  let body = options.body;

  if (user) headers["x-user-id"] = String(user.id);

  if (body && !(body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(body);
  }

  const res = await fetch(`${API}${path}`, { ...options, headers, body });
  const data = await res.json().catch(() => null);

  if (!res.ok) throw new Error(data?.message || `Request failed (${res.status})`);
  return data;
}

export async function downloadDocument(doc) {
  const user = getUser();
  const res = await fetch(`${API}/documents/${doc.id}/download`, {
    headers: { "x-user-id": String(user.id) },
  });
  if (!res.ok) throw new Error("Could not download this file");

  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = doc.document_name;
  a.click();
  URL.revokeObjectURL(url);
}

export function formatBytes(bytes) {
  if (!bytes) return "0 KB";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  if (bytes < 1024 ** 3) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${(bytes / 1024 ** 3).toFixed(1)} GB`;
}

export function formatDate(value) {
  if (!value) return "";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}