
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './ui/Sidebar'
import Topbar from './ui/Topbar'
import Login from './pages/Login'
import Products from './pages/Products'
import Promotions from './pages/Promotions'
import Users from './pages/Users'
import UserDetails from './pages/UserDetails'

export default function App(){
  return (
    <BrowserRouter>
      <div className="min-h-screen flex">
        <Sidebar />
        <div className="flex-1">
          <Topbar />
          <main className="p-8 max-w-6xl mx-auto">
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/produtos" element={<Products />} />
              <Route path="/promocoes/:id" element={<Promotions />} />
              <Route path="/usuarios" element={<Users />} />
              <Route path="/usuarios/:id" element={<UserDetails />} />
              <Route path="*" element={<Navigate to='/' replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}
