
import { useTheme } from '../theme/ThemeProvider'
export default function Topbar(){
  const { theme, toggle } = useTheme()
  return (
    <header className="flex items-center justify-between px-6 py-4 border-b card">
      <div className="flex items-center gap-4">
        <div className="text-lg font-bold text-blue-600">Dashboard</div>
        <div className="px-3 py-1 text-lg font-bold rounded bg-[color:var(--card)] text-purple-700">Admin</div>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={toggle} className="px-3 py-2 rounded border text-sm">{theme==='dark' ? 'Light' : 'Dark'}</button>
        <div className="px-3 py-2 rounded" style={{background:'linear-gradient(90deg,var(--primary), #6d28d9)', color:'white'}}>admin@supermarket.com</div>
      </div>
    </header>
  )
}
