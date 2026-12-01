import axios from "axios";

export const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

let encerrandoSessao = false;

function encerrarSessao() {
  if (encerrandoSessao) return;

  encerrandoSessao = true;

  localStorage.removeItem("token");
  localStorage.removeItem("usuario");

  alert("Sua sessão expirou ou é inválida. Entre novamente.");

  window.location.replace("/");
}

// Rotas públicas de autenticação
function rotaPublica(url?: string) {
  return [
    "/auth/google",
    "/auth/login",
    "/auth/register",
  ].includes(url || "");
}

// Interceptador de requisições
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token && !rotaPublica(config.url)) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Interceptador de respostas
api.interceptors.response.use(
  (response) => response,

  (error) => {
    if (
      error.response?.status === 401 &&
      !rotaPublica(error.config?.url)
    ) {
      encerrarSessao();
    }

    return Promise.reject(error);
  }
);