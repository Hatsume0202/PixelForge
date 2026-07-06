import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Image, Trash2 } from 'lucide-react'
import { useCollectionStore } from '@/stores/useCollectionStore'
import { formatRelativeTime } from '@/data/mockData'
import { Card } from '@/components/common/Card'
import { Badge } from '@/components/common/Badge'
import { Button } from '@/components/common/Button'
import { Input, Textarea } from '@/components/common/Input'
import { Modal } from '@/components/common/Modal'

export default function Collections() {
  const navigate = useNavigate()
  const { collections, createCollection, deleteCollection } = useCollectionStore()

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isConfirmDelete, setIsConfirmDelete] = useState<string | null>(null)
  const [newName, setNewName] = useState('')
  const [newDescription, setNewDescription] = useState('')
  const [newTags, setNewTags] = useState('')

  const openModal = () => {
    setNewName('')
    setNewDescription('')
    setNewTags('')
    setIsModalOpen(true)
  }

  const handleCreate = () => {
    if (!newName.trim()) return
    const tags = newTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean)
    createCollection({
      name: newName.trim(),
      description: newDescription.trim(),
      coverUrl: `https://placehold.co/400x300/1a1a2e/00f0ff?text=${encodeURIComponent(newName.trim())}`,
      assetCount: 0,
      tags,
    })
    setIsModalOpen(false)
  }

  const handleDelete = (id: string) => {
    deleteCollection(id)
    setIsConfirmDelete(null)
  }

  const tagVariants: Array<'cyan' | 'magenta' | 'green' | 'purple' | 'orange'> = [
    'cyan', 'magenta', 'green', 'purple', 'orange',
  ]

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between animate-slide-up">
        <div>
          <h1 className="text-2xl font-bold font-display text-text-primary">Collections</h1>
          <p className="text-text-secondary mt-1">Organize and manage your game assets</p>
        </div>
        <Button variant="gradient" size="md" leftIcon={<Plus className="w-4 h-4" />} onClick={openModal}>
          New Collection
        </Button>
      </div>

      {/* Collections Grid */}
      {collections.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-bg-tertiary flex items-center justify-center mb-4">
            <Image className="w-8 h-8 text-text-muted" />
          </div>
          <h3 className="text-lg font-display text-text-primary mb-2">No collections yet</h3>
          <p className="text-text-muted max-w-md mb-6">
            Create your first collection to start organizing your game assets.
          </p>
          <Button variant="gradient" leftIcon={<Plus className="w-4 h-4" />} onClick={openModal}>
            Create Collection
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {collections.map((collection, index) => (
            <div
              key={collection.id}
              className="animate-fade-in group relative"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <Card
                variant="default"
                padding="none"
                hover={false}
                className="overflow-hidden cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:border-accent-cyan/30 hover:shadow-lg hover:shadow-accent-cyan/5"
                onClick={() => navigate(`/library?collection=${collection.id}`)}
              >
                {/* Cover Image */}
                <div className="relative h-36 overflow-hidden">
                  <img
                    src={collection.coverUrl}
                    alt={collection.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-card via-bg-card/30 to-transparent" />
                </div>

                {/* Card Content */}
                <div className="p-4 space-y-3">
                  <h3 className="text-base font-semibold font-display text-text-primary truncate">
                    {collection.name}
                  </h3>

                  <p className="text-sm text-text-secondary line-clamp-2 leading-relaxed">
                    {collection.description}
                  </p>

                  {/* Asset Count */}
                  <div className="flex items-center gap-1.5 text-xs text-text-muted">
                    <Image className="w-3.5 h-3.5" />
                    <span>{collection.assetCount} asset{collection.assetCount !== 1 ? 's' : ''}</span>
                  </div>

                  {/* Tags */}
                  {collection.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {collection.tags.map((tag, i) => (
                        <Badge key={tag} variant={tagVariants[i % tagVariants.length]} size="sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Creation Date */}
                  <p className="text-[11px] text-text-muted">
                    Created {formatRelativeTime(collection.createdAt)}
                  </p>
                </div>
              </Card>

              {/* Delete Button (visible on hover) */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setIsConfirmDelete(collection.id)
                }}
                className="absolute top-2 right-2 p-1.5 rounded-lg bg-bg-card/80 backdrop-blur-sm border border-border-primary text-text-muted hover:text-accent-red hover:border-accent-red/30 opacity-0 group-hover:opacity-100 transition-all duration-200 cursor-pointer"
                title="Delete collection"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* New Collection Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="New Collection" size="md">
        <div className="space-y-4">
          <Input
            label="Collection Name"
            placeholder="e.g. Hero Characters"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
          />
          <Textarea
            label="Description"
            placeholder="Brief description of this collection..."
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            rows={3}
          />
          <Input
            label="Tags"
            placeholder="Comma separated (e.g. characters, rpg, fantasy)"
            value={newTags}
            onChange={(e) => setNewTags(e.target.value)}
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="gradient" onClick={handleCreate} disabled={!newName.trim()}>
              Save
            </Button>
          </div>
        </div>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isConfirmDelete !== null}
        onClose={() => setIsConfirmDelete(null)}
        title="Delete Collection"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-text-secondary">
            Are you sure you want to delete this collection? This action cannot be undone. Assets in this collection will not be deleted.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsConfirmDelete(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (isConfirmDelete) handleDelete(isConfirmDelete)
              }}
            >
              Delete
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
