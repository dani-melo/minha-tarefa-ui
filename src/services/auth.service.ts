import { api } from "./api";

interface Usuario {
  id: number;
  nome: string;
  email: string;
}

interface RespostaAutenticacao {
  mensagem: string;
  token: string;
  usuario: Usuario;
}

export async function autenticarGoogle(
  credential: string
): Promise<RespostaAutenticacao> {
  const resposta = await api.post<RespostaAutenticacao>(
    "/auth/google",
    { credential }
  );

  return resposta.data;
}