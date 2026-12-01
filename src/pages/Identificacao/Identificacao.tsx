
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { GoogleLogin } from '@react-oauth/google'
import { isAxiosError } from 'axios'

import {
  autenticarGoogle,
  autenticarUsuario,
  cadastrarUsuario,
} from '../../services/auth.service'

import type {
  RespostaAutenticacao,
} from '../../services/auth.service'

import './Identificacao.css'

function Identificacao() {
  const navigate = useNavigate()

  const [modoCadastro, setModoCadastro] = useState(false)
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  // Armazena a sessão e redireciona o usuário
  function concluirAutenticacao(
    dados: RespostaAutenticacao
  ) {
    if (!dados.token || !dados.usuario) {
      throw new Error('Resposta de autenticação inválida.')
    }

    localStorage.setItem('token', dados.token)

    localStorage.setItem(
      'usuario',
      JSON.stringify(dados.usuario)
    )

    navigate('/inicio', {
      replace: true,
      state: {
        nome: dados.usuario.nome,
      },
    })
  }

  // Tratamento das mensagens de erro da API
  function tratarErro(error: unknown) {
    if (isAxiosError(error)) {
      const mensagem = error.response?.data?.erro

      if (typeof mensagem === 'string') {
        setErro(mensagem)
        return
      }
    }

    setErro(
      'Não foi possível concluir a operação. Tente novamente.'
    )
  }

  // Login ou cadastro tradicional
  async function realizarAutenticacao(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault()

    if (carregando) return

    setErro('')

    if (modoCadastro && !nome.trim()) {
      setErro('Informe seu nome.')
      return
    }

    if (modoCadastro && senha.length < 8) {
      setErro('A senha deve possuir pelo menos 8 caracteres.')
      return
    }

    try {
      setCarregando(true)

      const dados = modoCadastro
        ? await cadastrarUsuario({
            nome: nome.trim(),
            email: email.trim(),
            senha,
          })
        : await autenticarUsuario({
            email: email.trim(),
            senha,
          })

      concluirAutenticacao(dados)

    } catch (error) {
      tratarErro(error)
    } finally {
      setCarregando(false)
    }
  }

  // Autenticação pelo Google
  async function realizarLoginGoogle(
    credential: string
  ) {
    if (carregando) return

    try {
      setErro('')
      setCarregando(true)

      const dados = await autenticarGoogle(credential)

      concluirAutenticacao(dados)

    } catch (error) {
      tratarErro(error)
    } finally {
      setCarregando(false)
    }
  }

  // Alterna entre login e cadastro
  function alternarModo() {
    setModoCadastro(!modoCadastro)
    setErro('')
    setSenha('')
    setMostrarSenha(false)
  }

  return (
    <main className="identificacao-page">
      <header className="app-header">
        <div className="logo">
          <div className="logo-icon">✓</div>

          <div>
            <h1>Minha Tarefa</h1>
            <p>Organize seus estudos em um só lugar</p>
          </div>
        </div>
      </header>

      <section className="identificacao-container">
        <div className="identificacao-card">
          <div className="user-icon">👤</div>

          <h2>
            {modoCadastro
              ? 'Crie sua conta'
              : 'Seja bem-vindo(a)!'}
          </h2>

          <p className="descricao">
            {modoCadastro
              ? 'Cadastre-se para organizar suas disciplinas e tarefas.'
              : 'Entre na sua conta para organizar seus estudos.'}
          </p>

          {erro && (
            <div className="mensagem-erro" role="alert">
              {erro}
            </div>
          )}

          <form onSubmit={realizarAutenticacao}>
            {modoCadastro && (
              <div className="auth-campo">
                <label htmlFor="nome">Nome completo</label>

                <input
                  id="nome"
                  type="text"
                  placeholder="Digite seu nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  autoComplete="name"
                  disabled={carregando}
                  required
                />
              </div>
            )}

            <div className="auth-campo">
              <label htmlFor="email">E-mail</label>

              <input
                id="email"
                type="email"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                disabled={carregando}
                required
              />
            </div>

            <div className="auth-campo">
              <label htmlFor="senha">Senha</label>

              <div className="senha-container">
                <input
                  id="senha"
                  type={mostrarSenha ? 'text' : 'password'}
                  placeholder="Digite sua senha"
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  autoComplete={
                    modoCadastro
                      ? 'new-password'
                      : 'current-password'
                  }
                  minLength={modoCadastro ? 8 : undefined}
                  disabled={carregando}
                  required
                />

                <button
                  type="button"
                  className="mostrar-senha"
                  onClick={() =>
                    setMostrarSenha(!mostrarSenha)
                  }
                  disabled={carregando}
                  aria-label={
                    mostrarSenha
                      ? 'Ocultar senha'
                      : 'Mostrar senha'
                  }
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                    <circle cx="12" cy="12" r="3" />

                    {mostrarSenha && (
                      <path d="M3 3l18 18" />
                    )}
                  </svg>
                </button>
              </div>

              {modoCadastro && (
                <small className="senha-orientacao">
                  Utilize pelo menos 8 caracteres.
                </small>
              )}
            </div>

            {!modoCadastro && (
              <div className="recuperar-senha">
                <button
                  type="button"
                  className="auth-link"
                  disabled={carregando}
                  onClick={() =>
                    alert('Funcionalidade em desenvolvimento.')
                  }
                >
                  Esqueceu sua senha?
                </button>
              </div>
            )}

            <button
              type="submit"
              className="auth-submit"
              disabled={carregando}
            >
              {carregando
                ? 'Aguarde...'
                : modoCadastro
                  ? 'Criar conta'
                  : 'Entrar'}
            </button>
          </form>

          <div className="auth-divisor">
            <span></span>
            <p>ou</p>
            <span></span>
          </div>

          <div className="google-login">
            {!carregando && (
              <GoogleLogin
                onSuccess={(credentialResponse) => {
                  if (credentialResponse.credential) {
                    realizarLoginGoogle(
                      credentialResponse.credential
                    )
                  } else {
                    setErro('Credencial Google não recebida.')
                  }
                }}
                onError={() => {
                  setErro(
                    'Não foi possível entrar com Google.'
                  )
                }}
              />
            )}
          </div>

          <div className="alternar-autenticacao">
            <span>
              {modoCadastro
                ? 'Já possui uma conta?'
                : 'Não tem uma conta?'}
            </span>

            <button
              type="button"
              className="auth-link"
              onClick={alternarModo}
              disabled={carregando}
            >
              {modoCadastro
                ? 'Faça login'
                : 'Cadastre-se'}
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Identificacao
