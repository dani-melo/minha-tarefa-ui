import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import AppLayout from '../../layouts/AppLayout'

import { listarTarefas } from '../../services/tarefas.service'
import type { Tarefa } from '../../services/tarefas.service'

import { listarDisciplinas } from '../../services/disciplinas.service'
import type { Disciplina } from '../../services/disciplinas.service'

import './ListaTarefas.css'

function ListaTarefas() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([])
  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  const [busca, setBusca] = useState('')
  const [filtroDisciplina, setFiltroDisciplina] = useState('')
  const [filtroStatus, setFiltroStatus] = useState('')

  useEffect(() => {
    async function carregarDados() {
      try {
        const [dadosTarefas, dadosDisciplinas] =
          await Promise.all([
            listarTarefas(),
            listarDisciplinas()
          ])

        setTarefas(dadosTarefas)
        setDisciplinas(dadosDisciplinas)

      } catch {
        setErro('Não foi possível carregar as tarefas.')
      } finally {
        setCarregando(false)
      }
    }

    carregarDados()
  }, [])

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    const correspondeBusca = tarefa.titulo
      .toLowerCase()
      .includes(busca.trim().toLowerCase())

    const correspondeDisciplina =
      !filtroDisciplina ||
      String(tarefa.disciplinaId) === filtroDisciplina

    const correspondeStatus =
      !filtroStatus ||
      tarefa.status === filtroStatus

    return (
      correspondeBusca &&
      correspondeDisciplina &&
      correspondeStatus
    )
  })

  return (
    <AppLayout>
      <div className="lista-tarefas-content">

        <header className="lista-tarefas-header">
          <div>
            <h2>Tarefas</h2>
            <p>Gerencie suas tarefas e acompanhe seu progresso.</p>
          </div>

          <NavLink
            to="/tarefas/nova"
            className="nova-tarefa-button"
          >
            + Nova tarefa
          </NavLink>
        </header>

        <section className="tarefas-filtros">
          <input
            type="search"
            placeholder="Buscar tarefa..."
            aria-label="Buscar tarefa"
            value={busca}
            onChange={(evento) => setBusca(evento.target.value)}
          />

          <select
            value={filtroDisciplina}
            onChange={(evento) =>
              setFiltroDisciplina(evento.target.value)
            }
            aria-label="Filtrar por disciplina"
          >
            <option value="">Todas as disciplinas</option>

            {disciplinas.map((disciplina) => (
              <option
                key={disciplina.id}
                value={disciplina.id}
              >
                {disciplina.nome}
              </option>
            ))}
          </select>

          <select
            value={filtroStatus}
            onChange={(evento) =>
              setFiltroStatus(evento.target.value)
            }
            aria-label="Filtrar por status"
          >
            <option value="">Todos os status</option>
            <option value="Pendente">Pendente</option>
            <option value="Em andamento">Em andamento</option>
            <option value="Concluida">Concluída</option>
          </select>
        </section>

        {carregando && <p>Carregando tarefas...</p>}

        {erro && <p role="alert">{erro}</p>}

        {!carregando && !erro && tarefas.length === 0 && (
          <section className="lista-tarefas-vazia">
            <div className="lista-vazia-icon">📋</div>

            <h3>Nenhuma tarefa cadastrada</h3>

            <p>
              Cadastre sua primeira tarefa para começar
              a organizar seus estudos.
            </p>

            <NavLink
              to="/tarefas/nova"
              className="lista-vazia-button"
            >
              + Nova tarefa
            </NavLink>
          </section>
        )}

        {!carregando &&
          !erro &&
          tarefas.length > 0 &&
          tarefasFiltradas.length === 0 && (
            <section className="lista-tarefas-vazia">
              <div className="lista-vazia-icon">🔍</div>

              <h3>Nenhuma tarefa encontrada</h3>

              <p>
                Tente alterar os filtros ou o termo da busca.
              </p>

              <button
                type="button"
                className="lista-vazia-button"
                onClick={() => {
                  setBusca('')
                  setFiltroDisciplina('')
                  setFiltroStatus('')
                }}
              >
                Limpar filtros
              </button>
            </section>
          )}

        {!carregando &&
          !erro &&
          tarefasFiltradas.length > 0 && (
            <section className="tarefas-listagem">
              {tarefasFiltradas.map((tarefa) => (
                <article
                  className="tarefa-card"
                  key={tarefa.id}
                >
                  <div>
                    <h3>{tarefa.titulo}</h3>

                    <p>
                      {tarefa.disciplina?.nome ??
                        disciplinas.find(
                          (disciplina) =>
                            disciplina.id === tarefa.disciplinaId
                        )?.nome ??
                        'Disciplina não encontrada'}
                    </p>
                  </div>

                  <div>
                    <p>
                      Entrega:{' '}
                      {new Date(tarefa.dataEntrega).toLocaleDateString(
                        'pt-BR',
                        { timeZone: 'UTC' }
                      )}
                    </p>
                  </div>

                  <div>
                    <span
                      className={`tarefa-status ${
                        tarefa.status === 'Pendente'
                          ? 'status-pendente'
                          : tarefa.status === 'Em andamento'
                            ? 'status-andamento'
                            : 'status-concluida'
                      }`}
                    >
                      {tarefa.status === 'Concluida'
                        ? 'Concluída'
                        : tarefa.status}
                    </span>
                  </div>

                  <div className="tarefa-acoes">
                    <NavLink to={`/tarefas/${tarefa.id}`}>
                      Ver detalhes
                    </NavLink>
                  </div>
                </article>
              ))}
            </section>
          )}

      </div>
    </AppLayout>
  )
}

export default ListaTarefas