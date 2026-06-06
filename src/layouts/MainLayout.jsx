import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import BottomNav from '../components/BottomNav'
import Footer from '../components/Footer'

const noFooterRoutes = ['/admin', '/booking', '/checkout', '/confirmed']

export default function MainLayout() {
  const { pathname } = useLocation()
  const showFooter = !noFooterRoutes.includes(pathname)

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        <Outlet />
      </main>
      {showFooter && <Footer />}
      <BottomNav />
    </div>
  )
}
