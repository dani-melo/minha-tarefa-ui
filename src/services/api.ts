
export const API_URL = "http://localhost:3000";

export async function apiFetch(
  url: string,
  options: RequestInit = {}
): Promise<Response> {
  const token = localStorage.getItem("token");

  const headers = new Headers(options.headers);

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const resposta = await fetch(url, {
    ...options,
    headers,
  });

  if (resposta.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");

    alert("Sua sessão expirou ou é inválida. Entre novamente.");

    window.location.replace("/");

    throw new Error("Sessão inválida ou expirada.");
  }

  return resposta;
}
