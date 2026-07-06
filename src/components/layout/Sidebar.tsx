import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Wand2,
  Image,
  FolderOpen,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react'
import { useUIStore } from '@/stores/useUIStore'

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/generator', label: 'Generator', icon: Wand2 },
  { path: '/library', label: 'Asset Library', icon: Image },
  { path: '/collections', label: 'Collections', icon: FolderOpen },
  { path: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const { sidebarOpen, toggleSidebar } = useUIStore()
  const location = useLocation()

  return (
    <aside
      className={`
        fixed left-0 top-0 h-full bg-bg-secondary border-r border-border-primary
        transition-all duration-300 z-40 flex flex-col
        ${sidebarOpen ? 'w-64' : 'w-16'}
      `}
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-border-primary">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-linear-to-br from-accent-cyan to-accent-purple flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          {sidebarOpen && (
            <div className="min-w-0">
              <h1 className="text-sm font-bold font-display text-text-primary truncate">
                PixelForge
              </h1>
              <p className="text-[10px] text-text-muted truncate">AI Asset Studio</p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = item.path === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(item.path)
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200
                ${isActive
                  ? 'bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20'
                  : 'text-text-muted hover:text-text-primary hover:bg-bg-hover border border-transparent'
                }
                ${!sidebarOpen ? 'justify-center px-2' : ''}
              `}
              title={!sidebarOpen ? item.label : undefined}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && (
                <span className="text-sm font-medium truncate">{item.label}</span>
              )}
              {isActive && sidebarOpen && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-accent-cyan glow" />
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Toggle Button */}
      <div className="p-2 border-t border-border-primary">
        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center p-2 text-text-muted hover:text-text-primary hover:bg-bg-hover rounded-lg transition-colors cursor-pointer"
          title={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          {sidebarOpen ? (
            <ChevronLeft className="w-4 h-4" />
          ) : (
            <ChevronRight className="w-4 h-4" />
          )}
        </button>
      </div>
    </aside>
  )
}
