
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Identificacao from './pages/Identificacao/Identificacao'
import Home from './pages/Home/Home'
import CadastroTarefa from './pages/Tarefas/CadastroTarefa'
import ListaTarefas from './pages/Tarefas/ListaTarefas'
import DetalhesTarefa from './pages/Tarefas/DetalhesTarefa'
import Disciplinas from './pages/Disciplinas/Disciplinas'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Rota pública */}
        <Route path="/" element={<Identificacao />} />

        {/* Rotas protegidas */}
        <Route element={<ProtectedRoute />}>

          <Route path="/inicio" element={<Home />} />

          <Route path="/disciplinas" element={<Disciplinas />} />
          <Route path="/disciplinas/nova" element={<Disciplinas />} />
          <Route path="/disciplinas/:id/editar" element={<Disciplinas />} />

          <Route path="/tarefas/nova" element={<CadastroTarefa />} />
          <Route path="/tarefas" element={<ListaTarefas />} />
          <Route path="/tarefas/:id" element={<DetalhesTarefa />} />
          <Route path="/tarefas/:id/editar" element={<CadastroTarefa />} />

        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
