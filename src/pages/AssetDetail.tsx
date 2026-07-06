import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAssetStore } from '@/stores/useAssetStore'
import { useCollectionStore } from '@/stores/useCollectionStore'
import { Card } from '@/components/common/Card'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { Modal } from '@/components/common/Modal'
import {
  formatDate,
  formatBytes,
  getAssetTypeColor,
  getStyleColor,
} from '@/data/mockData'
import {
  ArrowLeft,
  Download,
  Edit3,
  Trash2,
  Tag,
  Calendar,
  Ruler,
  FileType,
  HardDrive,
  FolderOpen,
  Image as ImageIcon,
} from 'lucide-react'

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

export default function AssetDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [showDeleteModal, setShowDeleteModal] = useState(false)

  const { getAssetById, deleteAsset } = useAssetStore()
  const { getCollectionById } = useCollectionStore()

  const asset = id ? getAssetById(id) : undefined
  const collection = asset?.collectionId
    ? getCollectionById(asset.collectionId)
    : undefined

  // ---- Asset not found ----
  if (!asset) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-24 h-24 rounded-2xl bg-bg-card border border-border-primary flex items-center justify-center mb-6">
          <ImageIcon className="w-10 h-10 text-text-muted opacity-40" />
        </div>
        <h2 className="text-2xl font-bold font-display text-text-primary mb-2">
          Asset not found
        </h2>
        <p className="text-sm text-text-muted max-w-sm mb-6">
          The asset you are looking for does not exist or may have been deleted.
        </p>
        <Button
          variant="primary"
          size="md"
          leftIcon={<ArrowLeft className="w-4 h-4" />}
          onClick={() => navigate('/library')}
        >
          Back to Library
        </Button>
      </div>
    )
  }

  // ---- Delete handler ----
  const handleDelete = () => {
    deleteAsset(asset.id)
    setShowDeleteModal(false)
    navigate('/library')
  }

  // ---- Metadata items ----
  const metaItems = [
    {
      icon: (
        <Calendar className="w-4 h-4" style={{ color: getAssetTypeColor(asset.type) }} />
      ),
      label: 'Created',
      value: formatDate(asset.createdAt),
    },
    {
      icon: (
        <Ruler className="w-4 h-4" style={{ color: getStyleColor(asset.style) }} />
      ),
      label: 'Dimensions',
      value: `${asset.width} x ${asset.height} px`,
    },
    {
      icon: <FileType className="w-4 h-4 text-text-muted" />,
      label: 'Format',
      value: asset.format.toUpperCase(),
    },
    {
      icon: <HardDrive className="w-4 h-4 text-text-muted" />,
      label: 'File Size',
      value: formatBytes(asset.size),
    },
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* === Back button === */}
      <Button
        variant="ghost"
        size="sm"
        leftIcon={<ArrowLeft className="w-4 h-4" />}
        onClick={() => navigate('/library')}
      >
        Back to Library
      </Button>

      {/* === Two-column layout === */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* ---- Left: Image (takes 3/5 on desktop) ---- */}
        <div className="lg:col-span-3">
          <Card variant="gradient-border" padding="none" className="overflow-hidden">
            <div className="aspect-[4/3] bg-bg-tertiary flex items-center justify-center">
              <img
                src={asset.url}
                alt={asset.name}
                className="w-full h-full object-contain p-2"
              />
            </div>
          </Card>
        </div>

        {/* ---- Right: Details (takes 2/5 on desktop) ---- */}
        <div className="lg:col-span-2 space-y-5">
          {/* Name */}
          <div>
            <h1 className="text-2xl font-bold font-display text-text-primary leading-tight">
              {asset.name}
            </h1>
            <p className="text-sm text-text-muted mt-1">
              Created {formatDate(asset.createdAt)}
            </p>
          </div>

          {/* Prompt */}
          <Card variant="default" padding="md">
            <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-2">
              Prompt
            </p>
            <p className="text-sm text-text-secondary italic leading-relaxed">
              &ldquo;{asset.prompt}&rdquo;
            </p>
          </Card>

          {/* Type / Style badges row */}
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: getAssetTypeColor(asset.type) }}
              />
              <Badge
                variant={assetTypeBadgeVariant[asset.type] || 'default'}
                size="md"
              >
                {asset.type}
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: getStyleColor(asset.style) }}
              />
              <Badge
                variant={styleBadgeVariant[asset.style] || 'default'}
                size="md"
              >
                {asset.style}
              </Badge>
            </div>
          </div>

          {/* Metadata grid */}
          <div className="grid grid-cols-2 gap-3">
            {metaItems.map((item) => (
              <div
                key={item.label}
                className="bg-bg-card border border-border-primary rounded-lg p-3"
              >
                <div className="flex items-center gap-1.5 mb-1.5">
                  {item.icon}
                  <span className="text-[10px] font-medium text-text-muted uppercase tracking-wider">
                    {item.label}
                  </span>
                </div>
                <p className="text-sm text-text-primary font-medium">
                  {item.value}
                </p>
              </div>
            ))}
            {collection && (
              <div className="bg-bg-card border border-border-primary rounded-lg p-3">
                <div className="flex items-center gap-1.5 mb-1.5">
                  <FolderOpen className="w-4 h-4 text-accent-cyan" />
                  <span className="text-[10px] font-medium text-text-muted uppercase tracking-wider">
                    Collection
                  </span>
                </div>
                <p className="text-sm text-accent-cyan font-medium">
                  {collection.name}
                </p>
              </div>
            )}
          </div>

          {/* Tags */}
          {asset.tags.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <Tag className="w-3.5 h-3.5 text-text-muted" />
                <span className="text-[10px] font-medium text-text-muted uppercase tracking-wider">
                  Tags
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {asset.tags.map((tag) => (
                  <Badge key={tag} variant="default" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 pt-2 border-t border-border-primary">
            <Button
              variant="primary"
              leftIcon={<Download className="w-4 h-4" />}
            >
              Download
            </Button>
            <Button
              variant="secondary"
              leftIcon={<Edit3 className="w-4 h-4" />}
            >
              Edit
            </Button>
            <Button
              variant="danger"
              leftIcon={<Trash2 className="w-4 h-4" />}
              onClick={() => setShowDeleteModal(true)}
            >
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* === Delete confirmation modal === */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete Asset"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-text-secondary leading-relaxed">
            Are you sure you want to delete{' '}
            <strong className="text-text-primary">{asset.name}</strong>?
            This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3 pt-1">
            <Button
              variant="ghost"
              size="md"
              onClick={() => setShowDeleteModal(false)}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              size="md"
              leftIcon={<Trash2 className="w-4 h-4" />}
              onClick={handleDelete}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
