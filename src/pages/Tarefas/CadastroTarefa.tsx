import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { isAxiosError } from 'axios'
import AppLayout from '../../layouts/AppLayout'

import {
  listarDisciplinas
} from '../../services/disciplinas.service'

import type {
  Disciplina
} from '../../services/disciplinas.service'

import {
  buscarTarefa,
  criarTarefa,
  atualizarTarefa
} from '../../services/tarefas.service'

import './CadastroTarefa.css'

function CadastroTarefa() {
  const navigate = useNavigate()
  const { id } = useParams()
  const editando = Boolean(id)

  const [titulo, setTitulo] = useState('')
  const [descricao, setDescricao] = useState('')
  const [disciplinaId, setDisciplinaId] = useState('')
  const [dataEntrega, setDataEntrega] = useState('')
  const [prioridade, setPrioridade] = useState('Media')
  const [status, setStatus] = useState('Pendente')

  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([])
  const [carregandoDisciplinas, setCarregandoDisciplinas] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')
  const [carregandoTarefa, setCarregandoTarefa] = useState(editando)
  const [falhaCarregamento, setFalhaCarregamento] = useState(false)

  useEffect(() => {
    async function carregarDisciplinas() {
      try {
        const dados = await listarDisciplinas()
        setDisciplinas(dados)
      } catch {
        setErro('Não foi possível carregar as disciplinas.')
      } finally {
        setCarregandoDisciplinas(false)
      }
    }

    carregarDisciplinas()
  }, [])

  useEffect(() => {
    if (!editando || !id) return

    async function carregarTarefa() {
      setCarregandoTarefa(true)
      setFalhaCarregamento(false)

      try {
        const tarefa = await buscarTarefa(Number(id))

        setTitulo(tarefa.titulo)
        setDescricao(tarefa.descricao ?? '')
        setDisciplinaId(String(tarefa.disciplinaId))
        setDataEntrega(tarefa.dataEntrega.slice(0, 10))
        setPrioridade(tarefa.prioridade)
        setStatus(tarefa.status)
      } catch {
        setFalhaCarregamento(true)
        setErro('Não foi possível carregar os dados da tarefa.')
      } finally {
        setCarregandoTarefa(false)
      }
    }

    carregarTarefa()
  }, [editando, id])

  const voltar = () => {
    if (editando) {
      navigate(`/tarefas/${id}`)
    } else {
      navigate('/tarefas')
    }
  }

  async function salvarTarefa(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()

    if (carregandoTarefa || falhaCarregamento || salvando) {
      return
    }

    setErro('')

    if (!titulo.trim() || !disciplinaId || !dataEntrega) {
      setErro('Preencha todos os campos obrigatórios.')
      return
    }

    setSalvando(true)

    try {
      const dados = {
        titulo: titulo.trim(),
        descricao: descricao.trim(),
        disciplinaId: Number(disciplinaId),
        dataEntrega: `${dataEntrega}T12:00:00.000Z`,
        prioridade,
        status
      }

      if (editando) {
        await atualizarTarefa(Number(id), dados)
        navigate(`/tarefas/${id}`)
      } else {
        await criarTarefa(dados)
        navigate('/tarefas')
      }

    } catch (error) {
      if (isAxiosError(error)) {
        const mensagem =
          error.response?.data?.erro ||
          error.response?.data?.message

        setErro(
          typeof mensagem === 'string'
            ? mensagem
            : 'Não foi possível salvar a tarefa. Tente novamente.'
        )
      } else {
        setErro('Não foi possível salvar a tarefa. Tente novamente.')
      }
    } finally {
      setSalvando(false)
    }
  }

  return (
    <AppLayout>
      <div className="cadastro-tarefa-content">

        <button
          className="voltar-button"
          type="button"
          onClick={voltar}
        >
          ← Voltar
        </button>

        <header className="cadastro-tarefa-header">
          <h2>{editando ? 'Editar tarefa' : 'Nova tarefa'}</h2>

          <p>
            {editando
              ? 'Atualize as informações da tarefa.'
              : 'Cadastre as informações da tarefa.'}
          </p>
        </header>

        <form className="tarefa-form" onSubmit={salvarTarefa}>

          <div className="form-group">
            <label htmlFor="titulo">
              Título da tarefa <span>*</span>
            </label>

            <input
              id="titulo"
              type="text"
              placeholder="Digite o título da tarefa"
              value={titulo}
              onChange={(evento) => setTitulo(evento.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="descricao">Descrição</label>

            <textarea
              id="descricao"
              placeholder="Digite uma descrição (opcional)"
              rows={4}
              value={descricao}
              onChange={(evento) => setDescricao(evento.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="disciplina">
                Disciplina <span>*</span>
              </label>

              <select
                id="disciplina"
                value={disciplinaId}
                onChange={(evento) => setDisciplinaId(evento.target.value)}
                required
                disabled={carregandoDisciplinas}
              >
                <option value="" disabled>
                  {carregandoDisciplinas
                    ? 'Carregando disciplinas...'
                    : 'Selecione uma disciplina'}
                </option>

                {disciplinas.map((disciplina) => (
                  <option key={disciplina.id} value={disciplina.id}>
                    {disciplina.nome}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="dataEntrega">
                Data de entrega <span>*</span>
              </label>

              <input
                id="dataEntrega"
                type="date"
                value={dataEntrega}
                onChange={(evento) => setDataEntrega(evento.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="prioridade">Prioridade</label>

              <select
                id="prioridade"
                value={prioridade}
                onChange={(evento) => setPrioridade(evento.target.value)}
              >
                <option value="Baixa">Baixa</option>
                <option value="Media">Média</option>
                <option value="Alta">Alta</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">Status</label>

              <select
                id="status"
                value={status}
                onChange={(evento) => setStatus(evento.target.value)}
              >
                <option value="Pendente">Pendente</option>
                <option value="Em andamento">Em andamento</option>
                <option value="Concluida">Concluída</option>
              </select>
            </div>
          </div>

          {erro && <p role="alert">{erro}</p>}

          <div className="form-actions">
            <button
              type="button"
              className="cancelar-button"
              onClick={() => navigate('/tarefas')}
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="salvar-button"
              disabled={
                salvando ||
                carregandoDisciplinas ||
                carregandoTarefa ||
                falhaCarregamento ||
                disciplinas.length === 0
              }
            >
              {salvando
                ? 'Salvando...'
                : carregandoTarefa
                  ? 'Carregando...'
                  : editando
                    ? 'Salvar alterações'
                    : 'Salvar'}
            </button>
          </div>

        </form>
      </div>
    </AppLayout>
  )
}

export default CadastroTarefa