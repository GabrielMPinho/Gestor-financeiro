import { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { user } from '../../data/mockData'
import { AppHeader } from './AppHeader'
import { Sidebar } from './Sidebar'

export function AppLayout() {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  function logout() {
    localStorage.removeItem('gestor-financeiro-auth')
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-obsidian-950">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-[284px]">
        <AppHeader user={user} onMenu={() => setSidebarOpen(true)} onLogout={logout} />
        <main className="px-4 py-6 sm:px-6 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
