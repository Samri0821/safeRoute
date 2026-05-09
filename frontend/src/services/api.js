import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
});

api.interceptors.request.use((config) => {
  const raw = localStorage.getItem("saferoute_auth_v1");
  if (raw) {
    try {
      const { token } = JSON.parse(raw);
      if (token) config.headers.Authorization = `Bearer ${token}`;
    } catch {
      // ignore
    }
  }
  return config;
});

function unwrap(res) {
  return res.data;
}

export const authApi = {
  register: (payload) => api.post("/api/auth/register", payload).then(unwrap),
  login: (payload) => api.post("/api/auth/login", payload).then(unwrap),
};

export const routesApi = {
  generate: (payload) => api.post("/api/routes/generate", payload).then(unwrap),
};

export const trackingApi = {
  update: (payload) => api.post("/api/location/update", payload).then(unwrap),
};

export const sosApi = {
  trigger: (payload) => api.post("/api/sos/trigger", payload).then(unwrap),
};

export const policeApi = {
  alerts: () => api.get("/api/police/alerts").then(unwrap),
  markResponded: (id) => api.put(`/api/police/alert/${id}`).then(unwrap),
  respond: (id) => api.put(`/api/police/alert/${id}`).then(unwrap),
};

// Service exports per documentation
export { api };
export default api;

