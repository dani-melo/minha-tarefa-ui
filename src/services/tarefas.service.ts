import { api } from "./api";

export interface Tarefa {
  id: number;
  titulo: string;
  descricao: string | null;
  dataEntrega: string;
  prioridade: string;
  status: string;
  disciplinaId: number;
  disciplina?: {
    id: number;
    nome: string;
    cargaHoraria: number;
  };
}

export interface DadosTarefa {
  titulo: string;
  descricao?: string;
  dataEntrega: string;
  prioridade: string;
  status: string;
  disciplinaId: number;
}

// Listar tarefas
export async function listarTarefas(): Promise<Tarefa[]> {
  const resposta = await api.get<Tarefa[]>("/tarefas");

  return resposta.data;
}

// Buscar tarefa por ID
export async function buscarTarefa(
  id: number
): Promise<Tarefa> {
  const resposta = await api.get<Tarefa>(
    `/tarefas/${id}`
  );

  return resposta.data;
}

// Cadastrar tarefa
export async function criarTarefa(
  dados: DadosTarefa
): Promise<Tarefa> {
  const resposta = await api.post<Tarefa>(
    "/tarefas",
    dados
  );

  return resposta.data;
}

// Atualizar tarefa
export async function atualizarTarefa(
  id: number,
  dados: Partial<DadosTarefa>
): Promise<Tarefa> {
  const resposta = await api.put<Tarefa>(
    `/tarefas/${id}`,
    dados
  );

  return resposta.data;
}

// Excluir tarefa
export async function excluirTarefa(
  id: number
): Promise<void> {
  await api.delete(`/tarefas/${id}`);
}