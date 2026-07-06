import { Menu, Bell, Search } from 'lucide-react'
import { useUIStore } from '@/stores/useUIStore'
import { useState } from 'react'

export function Header() {
  const { toggleSidebar } = useUIStore()
  const [showNotifications, setShowNotifications] = useState(false)

  return (
    <header className="h-16 bg-bg-secondary/80 backdrop-blur-md border-b border-border-primary flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="p-2 text-text-muted hover:text-text-primary hover:bg-bg-hover rounded-lg transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-bg-input border border-border-primary rounded-lg text-text-muted text-sm min-w-[260px]">
          <Search className="w-4 h-4" />
          <span className="text-text-muted">Search assets...</span>
          <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-bg-elevated text-text-muted border border-border-primary">
            ⌘K
          </span>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-text-muted hover:text-text-primary hover:bg-bg-hover rounded-lg transition-colors relative cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent-red rounded-full text-[9px] font-bold text-white flex items-center justify-center">
              2
            </span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 bg-bg-secondary border border-border-primary rounded-xl shadow-2xl shadow-black/40 animate-fade-in overflow-hidden">
              <div className="px-4 py-3 border-b border-border-primary">
                <p className="text-sm font-semibold text-text-primary">Notifications</p>
              </div>
              <div className="max-h-60 overflow-y-auto">
                {[
                  { message: 'Generation complete: Cyberpunk Hacker', time: '2m ago', type: 'success' },
                  { message: 'Storage at 85% capacity', time: '1h ago', type: 'warning' },
                ].map((n, i) => (
                  <div key={i} className="px-4 py-3 hover:bg-bg-hover transition-colors cursor-pointer">
                    <p className="text-sm text-text-primary">{n.message}</p>
                    <p className="text-xs text-text-muted mt-0.5">{n.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Avatar */}
        <div className="flex items-center gap-3 pl-3 border-l border-border-primary">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-text-primary">Dev Studio</p>
            <p className="text-[11px] text-text-muted">Pro Plan</p>
          </div>
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-accent-magenta to-accent-purple flex items-center justify-center">
            <span className="text-xs font-bold text-white">PF</span>
          </div>
        </div>
      </div>
    </header>
  )
}
