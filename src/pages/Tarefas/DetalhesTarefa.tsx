import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { isAxiosError } from 'axios'
import AppLayout from '../../layouts/AppLayout'

import {
  buscarTarefa,
  atualizarTarefa,
  excluirTarefa
} from '../../services/tarefas.service'

import type { Tarefa } from '../../services/tarefas.service'

import './DetalhesTarefa.css'

function DetalhesTarefa() {
  const navigate = useNavigate()
  const { id } = useParams()

  const [tarefa, setTarefa] = useState<Tarefa | null>(null)
  const [carregando, setCarregando] = useState(true)
  const [salvandoStatus, setSalvandoStatus] = useState(false)
  const [excluindo, setExcluindo] = useState(false)
  const [erro, setErro] = useState('')

  function mensagemErro(error: unknown, mensagemPadrao: string) {
    if (isAxiosError(error)) {
      const mensagem =
        error.response?.data?.erro ||
        error.response?.data?.message

      if (typeof mensagem === 'string') {
        return mensagem
      }
    }

    return mensagemPadrao
  }

  useEffect(() => {
    async function carregarTarefa() {
      setCarregando(true)
      setErro('')
      setTarefa(null)

      try {
        const dados = await buscarTarefa(Number(id))
        setTarefa(dados)
      } catch (error) {
        setErro(
          mensagemErro(
            error,
            'Não foi possível carregar os detalhes da tarefa.'
          )
        )
      } finally {
        setCarregando(false)
      }
    }

    if (id && /^\d+$/.test(id) && Number(id) > 0) {
      carregarTarefa()
    } else {
      setTarefa(null)
      setErro('Identificador da tarefa inválido.')
      setCarregando(false)
    }
  }, [id])

  async function alterarStatus(novoStatus: string) {
    if (!tarefa || salvandoStatus || excluindo) return

    setErro('')
    setSalvandoStatus(true)

    try {
      const tarefaAtualizada = await atualizarTarefa(
        tarefa.id,
        { status: novoStatus }
      )

      setTarefa({
        ...tarefa,
        ...tarefaAtualizada,
        disciplina:
          tarefaAtualizada.disciplina ?? tarefa.disciplina
      })

    } catch (error) {
      setErro(
        mensagemErro(
          error,
          'Não foi possível atualizar o status.'
        )
      )
    } finally {
      setSalvandoStatus(false)
    }
  }

  async function removerTarefa() {
    if (!tarefa || excluindo || salvandoStatus) return

    const confirmou = window.confirm(
      `Deseja realmente excluir a tarefa "${tarefa.titulo}"?`
    )

    if (!confirmou) return

    setErro('')
    setExcluindo(true)

    try {
      await excluirTarefa(tarefa.id)

      navigate('/tarefas', { replace: true })

    } catch (error) {
      setErro(
        mensagemErro(
          error,
          'Não foi possível excluir a tarefa.'
        )
      )
    } finally {
      setExcluindo(false)
    }
  }

  function classeStatus(status: string) {
    if (status === 'Em andamento') return 'em-andamento'
    if (status === 'Concluida') return 'concluida'
    return 'pendente'
  }

  return (
    <AppLayout>
      <div className="detalhes-tarefa-content">

        <button
          type="button"
          className="detalhes-voltar-button"
          onClick={() => navigate('/tarefas')}
        >
          ← Voltar
        </button>

        <header className="detalhes-tarefa-header">
          <h2>Detalhes da tarefa</h2>
        </header>

        {carregando && <p>Carregando tarefa...</p>}

        {erro && <p role="alert">{erro}</p>}

        {!carregando && tarefa && (
          <section className="detalhes-tarefa-card">

            <div className="detalhes-card-topo">

              <h3>{tarefa.titulo}</h3>

              <div className="detalhes-acoes">

                <select
                  className={`status-tarefa status-${classeStatus(tarefa.status)}`}
                  value={tarefa.status}
                  onChange={(evento) =>
                    alterarStatus(evento.target.value)
                  }
                  disabled={salvandoStatus || excluindo}
                  aria-label="Status da tarefa"
                >
                  <option value="Pendente">Pendente</option>
                  <option value="Em andamento">Em andamento</option>
                  <option value="Concluida">Concluída</option>
                </select>

                <button
                  type="button"
                  className="editar-tarefa-button"
                  onClick={() =>
                    navigate(`/tarefas/${tarefa.id}/editar`)
                  }
                  disabled={excluindo || salvandoStatus}
                >
                  ✏️ Editar
                </button>

                <button
                  type="button"
                  className="excluir-tarefa-button"
                  onClick={removerTarefa}
                  disabled={excluindo || salvandoStatus}
                  title="Excluir tarefa"
                >
                  {excluindo ? 'Excluindo...' : '🗑️ Excluir'}
                </button>

              </div>
            </div>

            {salvandoStatus && (
              <p role="status">Atualizando status...</p>
            )}

            <div className="detalhes-informacoes">

              <div className="detalhe-item">
                <span>Disciplina</span>
                <strong>
                  {tarefa.disciplina?.nome ??
                    'Disciplina não encontrada'}
                </strong>
              </div>

              <div className="detalhe-item">
                <span>Data de entrega</span>
                <strong>
                  {new Date(tarefa.dataEntrega).toLocaleDateString(
                    'pt-BR',
                    { timeZone: 'UTC' }
                  )}
                </strong>
              </div>

              <div className="detalhe-item">
                <span>Prioridade</span>
                <strong>
                  {tarefa.prioridade === 'Media'
                    ? 'Média'
                    : tarefa.prioridade}
                </strong>
              </div>

            </div>

            <div className="detalhes-descricao">
              <span>Descrição</span>
              <p>
                {tarefa.descricao || 'Nenhuma descrição informada.'}
              </p>
            </div>

          </section>
        )}

      </div>
    </AppLayout>
  )
}

export default DetalhesTarefa