import { Image, FolderOpen, Wand2, HardDrive, Clock, Plus, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { mockUserStats, formatBytes, formatRelativeTime } from '@/data/mockData'
import { StatCard } from '@/components/common/StatCard'
import { Card } from '@/components/common/Card'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'

const activityIcons: Record<string, React.ReactNode> = {
  generation: <Wand2 className="w-4 h-4" />,
  upload: <Image className="w-4 h-4" />,
  collection: <FolderOpen className="w-4 h-4" />,
  export: <Image className="w-4 h-4" />,
  edit: <Sparkles className="w-4 h-4" />,
}

const activityBadgeVariants: Record<string, 'cyan' | 'purple' | 'green' | 'orange' | 'magenta'> = {
  generation: 'cyan',
  upload: 'green',
  collection: 'purple',
  export: 'orange',
  edit: 'magenta',
}

export default function Dashboard() {
  const { totalAssets, totalCollections, totalGenerations, storageUsed, storageLimit, recentActivity } =
    mockUserStats

  const storagePercent = Math.round((storageUsed / storageLimit) * 100)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}
      <div className="animate-slide-up">
        <h1 className="text-2xl font-bold font-display text-text-primary">
          Welcome back, Creator
        </h1>
        <p className="text-text-secondary mt-1">
          Your game asset studio is ready. Here's what's happening.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Assets"
          value={totalAssets.toString()}
          icon={<Image className="w-5 h-5" />}
          color="cyan"
          trend={{ value: '+3', isUp: true }}
        />
        <StatCard
          title="Collections"
          value={totalCollections.toString()}
          icon={<FolderOpen className="w-5 h-5" />}
          color="purple"
          trend={{ value: '+1', isUp: true }}
        />
        <StatCard
          title="Generations"
          value={totalGenerations.toString()}
          icon={<Wand2 className="w-5 h-5" />}
          color="magenta"
          trend={{ value: '+12', isUp: true }}
        />
        <StatCard
          title="Storage Used"
          value={formatBytes(storageUsed)}
          icon={<HardDrive className="w-5 h-5" />}
          color="green"
          subtitle={`${storagePercent}% of ${formatBytes(storageLimit)}`}
        />
      </div>

      {/* Quick Actions + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Quick Actions */}
        <Card variant="gradient-border" padding="lg" className="lg:col-span-1 animate-slide-up">
          <h2 className="text-lg font-semibold font-display text-text-primary mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Link to="/generator" className="block">
              <Button
                variant="gradient"
                size="lg"
                leftIcon={<Wand2 className="w-4 h-4" />}
                className="w-full"
              >
                New Generation
              </Button>
            </Link>
            <Link to="/library" className="block">
              <Button
                variant="secondary"
                size="lg"
                leftIcon={<FolderOpen className="w-4 h-4" />}
                className="w-full"
              >
                Browse Library
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="lg"
              leftIcon={<Plus className="w-4 h-4" />}
              className="w-full"
            >
              Create Collection
            </Button>
          </div>
        </Card>

        {/* Recent Activity */}
        <Card padding="lg" className="lg:col-span-2 animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold font-display text-text-primary">
              Recent Activity
            </h2>
            <Badge variant="cyan" size="sm">
              <Clock className="w-3 h-3" />
              Latest
            </Badge>
          </div>
          <div className="space-y-1">
            {recentActivity.slice(0, 6).map((activity) => (
              <div
                key={activity.id}
                className="flex items-center gap-3 py-3 border-b border-border-primary last:border-b-0"
              >
                <div
                  className={`flex items-center justify-center w-8 h-8 rounded-lg border ${activityBadgeVariants[activity.type] || 'default'}-themed`}
                  style={{
                    backgroundColor: `var(--color-accent-${activityBadgeVariants[activity.type] || 'cyan'})10`,
                    borderColor: `var(--color-accent-${activityBadgeVariants[activity.type] || 'cyan'})20`,
                    color: `var(--color-accent-${activityBadgeVariants[activity.type] || 'cyan'})`,
                  }}
                >
                  {activityIcons[activity.type] || <Clock className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-text-primary truncate">{activity.message}</p>
                  <p className="text-xs text-text-muted mt-0.5">
                    {formatRelativeTime(activity.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
