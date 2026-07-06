import type { ReactNode } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string
  icon: ReactNode
  trend?: { value: string; isUp: boolean }
  subtitle?: string
  color?: 'cyan' | 'magenta' | 'green' | 'purple' | 'orange'
}

const colorAccents: Record<string, string> = {
  cyan: 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/20',
  magenta: 'bg-accent-magenta/10 text-accent-magenta border-accent-magenta/20',
  green: 'bg-accent-green/10 text-accent-green border-accent-green/20',
  purple: 'bg-accent-purple/10 text-accent-purple border-accent-purple/20',
  orange: 'bg-accent-orange/10 text-accent-orange border-accent-orange/20',
}

export function StatCard({ title, value, icon, trend, subtitle, color = 'cyan' }: StatCardProps) {
  return (
    <div className="bg-bg-card border border-border-primary rounded-xl p-4 hover:border-border-accent/30 transition-all duration-300 animate-fade-in">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">
            {title}
          </p>
          <p className="text-2xl font-bold font-display text-text-primary">{value}</p>
          {subtitle && (
            <p className="text-xs text-text-muted">{subtitle}</p>
          )}
        </div>
        <div className={`p-2.5 rounded-lg border ${colorAccents[color]}`}>
          {icon}
        </div>
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1 text-xs">
          {trend.isUp ? (
            <TrendingUp className="w-3.5 h-3.5 text-accent-green" />
          ) : (
            <TrendingDown className="w-3.5 h-3.5 text-accent-red" />
          )}
          <span className={trend.isUp ? 'text-accent-green' : 'text-accent-red'}>
            {trend.value}
          </span>
          <span className="text-text-muted">vs last month</span>
        </div>
      )}
    </div>
  )
}
