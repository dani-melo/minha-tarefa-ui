import { api } from "./api";

export interface Disciplina {
  id: number;
  nome: string;
  cargaHoraria: number;
}

export interface DadosDisciplina {
  nome: string;
  cargaHoraria: number;
}

// Listar disciplinas
export async function listarDisciplinas(): Promise<Disciplina[]> {
  const resposta = await api.get<Disciplina[]>("/disciplinas");

  return resposta.data;
}

// Cadastrar disciplina
export async function criarDisciplina(
  dados: DadosDisciplina
): Promise<Disciplina> {
  const resposta = await api.post<Disciplina>(
    "/disciplinas",
    dados
  );

  return resposta.data;
}

// Atualizar disciplina
export async function atualizarDisciplina(
  id: number,
  dados: DadosDisciplina
): Promise<Disciplina> {
  const resposta = await api.put<Disciplina>(
    `/disciplinas/${id}`,
    dados
  );

  return resposta.data;
}

// Excluir disciplina
export async function excluirDisciplina(
  id: number
): Promise<void> {
  await api.delete(`/disciplinas/${id}`);
}