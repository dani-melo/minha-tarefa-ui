
import { api } from "./api";

interface Usuario {
  id: number;
  nome: string;
  email: string;
}

export interface RespostaAutenticacao {
  mensagem: string;
  token: string;
  usuario: Usuario;
}

interface DadosCadastro {
  nome: string;
  email: string;
  senha: string;
}

interface DadosLogin {
  email: string;
  senha: string;
}

// Autenticação pelo Google
export async function autenticarGoogle(
  credential: string
): Promise<RespostaAutenticacao> {
  const resposta = await api.post<RespostaAutenticacao>(
    "/auth/google",
    { credential }
  );

  return resposta.data;
}

// Cadastro de usuário
export async function cadastrarUsuario(
  dados: DadosCadastro
): Promise<RespostaAutenticacao> {
  const resposta = await api.post<RespostaAutenticacao>(
    "/auth/register",
    dados
  );

  return resposta.data;
}

// Login com e-mail e senha
export async function autenticarUsuario(
  dados: DadosLogin
): Promise<RespostaAutenticacao> {
  const resposta = await api.post<RespostaAutenticacao>(
    "/auth/login",
    dados
  );

  return resposta.data;
}
