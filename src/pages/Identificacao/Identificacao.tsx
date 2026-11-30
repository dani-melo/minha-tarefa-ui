
import { useNavigate } from 'react-router-dom'
import { GoogleLogin } from '@react-oauth/google'
import './Identificacao.css'

function Identificacao() {
  const navigate = useNavigate()

  async function autenticarGoogle(credential: string) {
    try {
      const resposta = await fetch(
        'http://localhost:3000/auth/google',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ credential }),
        }
      )

      const dados = await resposta.json()

      if (!resposta.ok) {
        throw new Error(
          dados.erro || 'Erro na autenticação'
        )
      }

      if (!dados.token || !dados.usuario) {
        throw new Error('Resposta de autenticação inválida.')
      }

      // Armazena o token JWT
      localStorage.setItem('token', dados.token)

      // Armazena os dados do usuário autenticado
      localStorage.setItem(
        'usuario',
        JSON.stringify(dados.usuario)
      )

      // Redireciona para a página inicial
      navigate('/inicio', {
        replace: true,
        state: {
          nome: dados.usuario.nome,
        },
      })

    } catch (erro) {
      console.error('Erro ao autenticar:', erro)
      alert('Não foi possível concluir o login.')
    }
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

          <h2>Seja bem-vindo(a)!</h2>

          <p className="descricao">
            Entre com sua conta Google para organizar
            suas disciplinas e tarefas.
          </p>

          <div className="google-login">
            <GoogleLogin
              onSuccess={(credentialResponse) => {
                if (credentialResponse.credential) {
                  autenticarGoogle(
                    credentialResponse.credential
                  )
                } else {
                  alert('Credencial Google não recebida.')
                }
              }}
              onError={() => {
                alert('Não foi possível entrar com Google.')
              }}
            />
          </div>
        </div>
      </section>
    </main>
  )
}

export default Identificacao
