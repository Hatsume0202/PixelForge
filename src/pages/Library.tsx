import { useNavigate } from 'react-router-dom'
import { useAssetStore } from '@/stores/useAssetStore'
import { Card } from '@/components/common/Card'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { Input } from '@/components/common/Input'
import {
  formatRelativeTime,
  getAssetTypeColor,
} from '@/data/mockData'
import { Search, Grid3x3, SlidersHorizontal } from 'lucide-react'
import type { AssetType, StyleType } from '@/types'

const assetTypes: { value: AssetType | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'character', label: 'Character' },
  { value: 'environment', label: 'Environment' },
  { value: 'prop', label: 'Prop' },
  { value: 'ui', label: 'UI' },
  { value: 'icon', label: 'Icon' },
  { value: 'spritesheet', label: 'Spritesheet' },
  { value: 'conceptart', label: 'Concept Art' },
]

const styleTypes: { value: StyleType; label: string }[] = [
  { value: 'pixelart', label: 'Pixel Art' },
  { value: 'lowpoly', label: 'Low Poly' },
  { value: 'flat', label: 'Flat' },
  { value: 'realistic', label: 'Realistic' },
  { value: 'anime', label: 'Anime' },
  { value: 'vector', label: 'Vector' },
  { value: 'voxel', label: 'Voxel' },
  { value: 'watercolor', label: 'Watercolor' },
]

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'name', label: 'Name' },
  { value: 'type', label: 'Type' },
] as const

const assetTypeBadgeVariant: Record<string, 'cyan' | 'purple' | 'orange' | 'green' | 'magenta' | 'yellow' | 'red'> = {
  character: 'cyan',
  environment: 'purple',
  prop: 'orange',
  ui: 'green',
  icon: 'magenta',
  spritesheet: 'yellow',
  conceptart: 'red',
}

const styleBadgeVariant: Record<string, 'cyan' | 'purple' | 'green' | 'orange' | 'magenta' | 'yellow' | 'red' | 'default'> = {
  pixelart: 'cyan',
  lowpoly: 'purple',
  flat: 'green',
  realistic: 'orange',
  anime: 'magenta',
  vector: 'yellow',
  voxel: 'red',
  watercolor: 'default',
}

export default function Library() {
  const navigate = useNavigate()
  const { filters, setFilters, resetFilters, getFilteredAssets } = useAssetStore()
  const filteredAssets = getFilteredAssets()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-bold font-display text-text-primary">
            Asset Library
          </h1>
          <p className="text-sm text-text-muted mt-1">
            {filteredAssets.length}{' '}
            {filteredAssets.length === 1 ? 'asset' : 'assets'} total
          </p>
        </div>
        {(filters.type !== 'all' ||
          filters.style !== 'all' ||
          filters.search !== '' ||
          filters.sort !== 'newest') && (
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
          >
            Reset Filters
          </Button>
        )}
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
        <Input
          placeholder="Search assets by name, prompt, or tags..."
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
          className="pl-10"
        />
      </div>

      {/* Type Filter Chips */}
      <div className="flex flex-wrap gap-2">
        {assetTypes.map(({ value, label }) => (
          <button
            key={value}
            onClick={() => setFilters({ type: value })}
            className={`
              inline-flex items-center px-3 py-1.5 text-xs font-medium rounded-full border
              transition-all duration-200 cursor-pointer whitespace-nowrap
              ${
                filters.type === value
                  ? 'bg-accent-cyan/10 text-accent-cyan border-accent-cyan/30 shadow-[0_0_8px_rgba(0,240,255,0.15)]'
                  : 'bg-bg-card text-text-secondary border-border-primary hover:border-border-secondary hover:text-text-primary'
              }
            `}
          >
            {value !== 'all' && (
              <span
                className="inline-block w-2 h-2 rounded-full mr-1.5"
                style={{ backgroundColor: getAssetTypeColor(value) }}
              />
            )}
            {label}
          </button>
        ))}
      </div>

      {/* Style Filters + Sort Row */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-medium text-text-muted uppercase tracking-wider mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5 inline mr-1" />
            Style:
          </span>
          <button
            onClick={() => setFilters({ style: 'all' })}
            className={`
              px-2.5 py-1 text-xs font-medium rounded-lg border transition-all duration-200 cursor-pointer
              ${
                filters.style === 'all'
                  ? 'bg-accent-purple/10 text-accent-purple border-accent-purple/30'
                  : 'bg-bg-card text-text-secondary border-border-primary hover:border-border-secondary hover:text-text-primary'
              }
            `}
          >
            All
          </button>
          {styleTypes.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setFilters({ style: value })}
              className={`
                px-2.5 py-1 text-xs font-medium rounded-lg border transition-all duration-200 cursor-pointer
                ${
                  filters.style === value
                    ? 'bg-accent-purple/10 text-accent-purple border-accent-purple/30'
                    : 'bg-bg-card text-text-secondary border-border-primary hover:border-border-secondary hover:text-text-primary'
                }
              `}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          <label className="text-xs text-text-muted">Sort:</label>
          <select
            value={filters.sort}
            onChange={(e) =>
              setFilters({
                sort: e.target.value as 'newest' | 'oldest' | 'name' | 'type',
              })
            }
            className="
              px-3 py-1.5 text-xs font-medium rounded-lg border
              bg-bg-card text-text-secondary border-border-primary
              focus:outline-none focus:ring-1 focus:ring-accent-cyan/30 focus:border-accent-cyan/30
              cursor-pointer appearance-none
            "
          >
            {sortOptions.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Asset Grid / Empty State */}
      {filteredAssets.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-20 h-20 rounded-2xl bg-bg-card border border-border-primary flex items-center justify-center mb-5">
            <Grid3x3 className="w-8 h-8 text-text-muted opacity-40" />
          </div>
          <h3 className="text-lg font-semibold font-display text-text-primary mb-2">
            No assets found
          </h3>
          <p className="text-sm text-text-muted max-w-sm">
            No assets match your current filters. Try adjusting your search
            terms or changing the filter criteria.
          </p>
          <Button
            variant="primary"
            size="sm"
            className="mt-5"
            onClick={resetFilters}
          >
            Reset All Filters
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredAssets.map((asset, index) => (
            <Card
              key={asset.id}
              variant="default"
              hover
              padding="none"
              className="animate-fade-in overflow-hidden cursor-pointer group"
              style={{ animationDelay: `${index * 60}ms` }}
              onClick={() => navigate(`/library/${asset.id}`)}
            >
              {/* Thumbnail */}
              <div className="aspect-[4/3] bg-bg-tertiary overflow-hidden relative">
                <img
                  src={asset.thumbnailUrl}
                  alt={asset.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-card/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Info */}
              <div className="p-3 space-y-2">
                <h3 className="text-sm font-semibold text-text-primary truncate group-hover:text-accent-cyan transition-colors duration-200">
                  {asset.name}
                </h3>

                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge
                    variant={assetTypeBadgeVariant[asset.type] || 'default'}
                    size="sm"
                  >
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: getAssetTypeColor(asset.type) }}
                    />
                    {asset.type}
                  </Badge>
                  <Badge
                    variant={styleBadgeVariant[asset.style] || 'default'}
                    size="sm"
                  >
                    {asset.style}
                  </Badge>
                </div>

                <p className="text-[10px] text-text-muted">
                  {formatRelativeTime(asset.createdAt)}
                </p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
