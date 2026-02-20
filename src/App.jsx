import { ToastProvider } from './context/ToastContext'
import Dashboard from './pages/Dashboard'

function App() {
  return (
    <ToastProvider>
      <Dashboard />
    </ToastProvider>
  )
}

export default App