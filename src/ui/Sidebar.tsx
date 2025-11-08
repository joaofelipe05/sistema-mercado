
import { Link, useLocation } from 'react-router-dom'
export default function Sidebar(){
  const loc = useLocation()
  const items = [
    { to: '/produtos', label: 'Produtos', icon: '📦' },
    { to: '/usuarios', label: 'Usuários', icon: '👥' },
  ]
  return (
    <aside className="w-64 p-6 border-r hidden md:block" style={{background:'transparent'}}>
      <div className="mb-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{background:'#eef2ff', color:'#3730a3'}}>S</div>
        <div>
          <div className="text-sm font-semibold text-gray-800">Supermercado</div>
          <div className="text-xs text-gray-400">Painel administrativo</div>
        </div>
      </div>
      <nav className="space-y-2">
        {items.map(i=> (
          <Link key={i.to} to={i.to} className={`flex items-center gap-3 px-3 py-2 rounded-lg ${loc.pathname.startsWith(i.to)? 'bg-[color:var(--card)] shadow' : 'text-gray-500 hover:bg-[color:var(--card)]'}`}>
            <div className="text-lg">{i.icon}</div>
            <div className="text-sm font-medium">{i.label}</div>
          </Link>
        ))}
      </nav>
    </aside>
  )
}
