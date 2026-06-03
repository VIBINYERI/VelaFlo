import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-[#0D0D0F]">
      <Sidebar />
      <main className="flex-1 ml-16 min-h-screen overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
