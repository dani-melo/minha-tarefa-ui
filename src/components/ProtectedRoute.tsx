
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoute() {
  const token = localStorage.getItem('token')

  if (!token) {
    return <Navigate to="/" replace />
  }

  try {
    // Obtém os dados do JWT
    const payload = token.split('.')[1]

    const base64 = payload
      .replace(/-/g, '+')
      .replace(/_/g, '/')

    const dados = JSON.parse(atob(base64))

    // Verifica se o token está expirado
    if (!dados.exp || dados.exp * 1000 <= Date.now()) {
      localStorage.removeItem('token')
      localStorage.removeItem('usuario')

      return <Navigate to="/" replace />
    }

    // Permite o acesso às rotas protegidas
    return <Outlet />

  } catch {
    // Remove os dados caso o token seja inválido
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')

    return <Navigate to="/" replace />
  }
}

export default ProtectedRoute
