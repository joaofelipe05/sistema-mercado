import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const DEMO_EMAIL = 'admin@supermarket.com'
const DEMO_PASS = '1234'

export default function Login() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const navigate = useNavigate()

  function submit(e: React.FormEvent) {
    e.preventDefault()

    if (email === DEMO_EMAIL && senha === DEMO_PASS) {
      localStorage.setItem('logado', 'true') // salva login
      navigate('/produtos')
    } else {
      alert('Credenciais inválidas — use admin@supermarket.com / 1234')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-20 card p-8">
      <h1 className="text-2xl font-semibold text-gray-800 mb-1">Entrar</h1>
      <p className="text-sm text-gray-500 mb-6">Painel administrativo — acesso apenas funcionários</p>
      <form onSubmit={submit} className="space-y-4">
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="E-mail" className="w-full border rounded-lg px-4 py-3" type="email" />
        <input value={senha} onChange={e => setSenha(e.target.value)} placeholder="Senha" className="w-full border rounded-lg px-4 py-3" type="password" />
        <button className="w-full btn-primary">Entrar</button>
      </form>
      <div className="mt-4 text-xs text-gray-400">demo: admin@supermarket.com / 1234</div>
    </div>
  )
}
