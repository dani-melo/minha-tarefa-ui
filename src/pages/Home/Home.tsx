import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import AppLayout from '../../layouts/AppLayout'

import {
  listarDisciplinas,
  type Disciplina
} from '../../services/disciplinas.service'

import {
  listarTarefas,
  type Tarefa
} from '../../services/tarefas.service'

import './Home.css'

function Home() {
  const [disciplinas, setDisciplinas] = useState<Disciplina[]>([])
  const [tarefas, setTarefas] = useState<Tarefa[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  let nome = 'Estudante'

  try {
    const usuarioSalvo = localStorage.getItem('usuario')

    if (usuarioSalvo) {
      const usuario = JSON.parse(usuarioSalvo)
      nome = usuario.nome || 'Estudante'
    }
  } catch {
    nome = 'Estudante'
  }

  useEffect(() => {
    async function carregarResumo() {
      setCarregando(true)
      setErro('')

      try {
        const [dadosDisciplinas, dadosTarefas] =
          await Promise.all([
            listarDisciplinas(),
            listarTarefas()
          ])

        setDisciplinas(dadosDisciplinas)
        setTarefas(dadosTarefas)

      } catch {
        setErro('Não foi possível carregar o resumo.')
      } finally {
        setCarregando(false)
      }
    }

    carregarResumo()
  }, [])

  const totalDisciplinas = disciplinas.length
  const totalTarefas = tarefas.length

  const totalPendentes = tarefas.filter(
    tarefa => tarefa.status !== 'Concluida'
  ).length

  const totalConcluidas = tarefas.filter(
    tarefa => tarefa.status === 'Concluida'
  ).length

  const proximasTarefas = tarefas
    .filter(tarefa => tarefa.status !== 'Concluida')
    .sort(
      (a, b) =>
        new Date(a.dataEntrega).getTime() -
        new Date(b.dataEntrega).getTime()
    )
    .slice(0, 5)

  const dataAtual = new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  function exibirTotal(total: number) {
    return carregando || erro ? '—' : total
  }

  return (
    <AppLayout>
      <div className="home-content">

        <header className="home-header">
          <div>
            <h2>Olá, {nome}!👋</h2>
            <p>
              Organize suas disciplinas e acompanhe suas tarefas.
            </p>
          </div>

          <span className="home-date">{dataAtual}</span>
        </header>

        <section className="acessos">

          <NavLink to="/disciplinas" className="acesso-card">
            <div className="acesso-icon">📖</div>

            <div className="acesso-info">
              <h3>Disciplinas</h3>
              <p>
                Cadastre suas disciplinas e mantenha seus estudos organizados.
              </p>
              <span className="acesso-link">Acessar</span>
            </div>
          </NavLink>

          <NavLink to="/tarefas" className="acesso-card">
            <div className="acesso-icon">📋</div>

            <div className="acesso-info">
              <h3>Tarefas</h3>
              <p>
                Organize suas tarefas e acompanhe seu progresso.
              </p>
              <span className="acesso-link">Acessar</span>
            </div>
          </NavLink>

        </section>

        <section className="resumo-section">

          <h3 className="section-title">Resumo</h3>

          {erro && <p role="alert">{erro}</p>}

          <div className="resumo">

            <div className="resumo-card">
              <div className="resumo-icon">📖</div>

              <div className="resumo-info">
                <strong>{exibirTotal(totalDisciplinas)}</strong>
                <span>Disciplinas</span>
              </div>
            </div>

            <div className="resumo-card">
              <div className="resumo-icon">📋</div>

              <div className="resumo-info">
                <strong>{exibirTotal(totalTarefas)}</strong>
                <span>Tarefas</span>
              </div>
            </div>

            <div className="resumo-card">
              <div className="resumo-icon">⏰</div>

              <div className="resumo-info">
                <strong>{exibirTotal(totalPendentes)}</strong>
                <span>Pendentes</span>
              </div>
            </div>

            <div className="resumo-card">
              <div className="resumo-icon">✅</div>

              <div className="resumo-info">
                <strong>{exibirTotal(totalConcluidas)}</strong>
                <span>Concluídas</span>
              </div>
            </div>

          </div>
        </section>

        <section className="proximas-tarefas">

          <div className="section-header">
            <h3 className="section-title">
              Próximas tarefas
            </h3>

            <NavLink
              to="/tarefas"
              className="ver-todas"
            >
              Ver todas
            </NavLink>
          </div>

          {carregando ? (
            <div className="tarefas-vazio">
              <p>Carregando tarefas...</p>
            </div>

          ) : erro ? (
            <div className="tarefas-vazio">
              <p>Não foi possível carregar as tarefas.</p>
            </div>

          ) : proximasTarefas.length === 0 ? (
            <div className="tarefas-vazio">
              <div className="tarefas-vazio-icon">
                📋
              </div>

              <p>
                {tarefas.length === 0
                  ? 'Nenhuma tarefa cadastrada ainda.'
                  : 'Nenhuma tarefa pendente.'}
              </p>
            </div>

          ) : (
            <div className="home-lista-tarefas">

              {proximasTarefas.map(tarefa => (
                <NavLink
                  key={tarefa.id}
                  to={`/tarefas/${tarefa.id}`}
                  className="home-tarefa-item"
                >
                  <div className="home-tarefa-icone">
                    📋
                  </div>

                  <div className="home-tarefa-info">
                    <strong>{tarefa.titulo}</strong>

                    <span>
                      {tarefa.disciplina?.nome ??
                        disciplinas.find(
                          disciplina =>
                            disciplina.id === tarefa.disciplinaId
                        )?.nome ??
                        'Disciplina não encontrada'}
                    </span>
                  </div>

                  <span className="home-tarefa-data">
                    {new Date(
                      tarefa.dataEntrega
                    ).toLocaleDateString('pt-BR', {
                      timeZone: 'UTC'
                    })}
                  </span>

                </NavLink>
              ))}

            </div>
          )}

        </section>

      </div>
    </AppLayout>
  )
}

export default Home