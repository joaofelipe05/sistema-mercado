
import { useParams, useNavigate } from 'react-router-dom'
import { loadUsers, saveUsers } from '../utils/storage'
export default function UserDetails(){

  const { id } = useParams(); const navigate = useNavigate()
  const list = loadUsers(); const user = list.find(u=>u.id===Number(id))
  if(!user) return <p>Usuário não encontrado</p>
  function remove(){ if(!confirm('Remover?')) return; const n=list.filter(x=>x.id!==user.id); saveUsers(n); navigate('/usuarios') }

  return (
    
    <div className="card p-6 max-w-lg">
      <h2 className="text-xl font-semibold mb-4">{user.nome}</h2>
      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600"><div><div className="text-xs text-gray-400">Email</div><div>{user.email}</div></div><div><div className="text-xs text-gray-400">CPF</div><div>{user.cpf}</div></div></div>
      <div className="mt-4"><button onClick={remove} className="px-3 py-2 border rounded text-red-600">Remover</button></div>
    </div>
  )
}
