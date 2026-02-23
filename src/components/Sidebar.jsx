import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Truck, Package, ShoppingCart, User } from 'lucide-react'

const navItems = [
  { to: '/head-office', icon: LayoutDashboard, label: 'Head Office' },
  { to: '/suppliers', icon: Truck, label: 'Fournisseurs' },
  { to: '/products', icon: Package, label: 'Produits' },
  { to: '/orders', icon: ShoppingCart, label: 'Commandes' },
  { to: '/account', icon: User, label: 'Compte' },
]

export default function Sidebar() {
  return (
    <aside className="w-64 min-h-screen flex flex-col bg-white border-r border-gray-200">
      {/* Logo / Brand */}
      <div className="px-6 py-6 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-[#0088ff] flex items-center justify-center">
            <span className="text-white font-bold text-sm">NFA</span>
          </div>
          <div>
            <p className="text-gray-900 font-bold text-base leading-tight">NFA Admin</p>
            <p className="text-gray-400 text-xs">Weaver Enterprise</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar-item ${isActive ? 'active' : ''}`
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-gray-100">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#0088ff] flex items-center justify-center text-white text-xs font-semibold">
            AD
          </div>
          <div>
            <p className="text-gray-800 text-sm font-medium">Admin</p>
            <p className="text-gray-400 text-xs">admin@weaver.fr</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
