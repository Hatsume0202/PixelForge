import { useState } from 'react'
import { User, Key, Database, AlertTriangle, Save, RotateCcw, ChevronDown } from 'lucide-react'
import { mockUserStats, formatBytes } from '@/data/mockData'
import { Card } from '@/components/common/Card'
import { Button } from '@/components/common/Button'
import { Input, Textarea } from '@/components/common/Input'

/* ---------- Inline Toggle Switch ---------- */
function Toggle({ enabled, onChange }: { enabled: boolean; onChange: (v: boolean) => void }) {
  return (
    <div
      onClick={() => onChange(!enabled)}
      className="relative w-12 h-6 rounded-full cursor-pointer transition-colors shrink-0"
      style={{ backgroundColor: enabled ? '#00f0ff' : '#1a1a4e' }}
    >
      <div
        className="absolute w-5 h-5 bg-white rounded-full top-0.5 transition-transform"
        style={{ transform: enabled ? 'translateX(26px)' : 'translateX(2px)' }}
      />
    </div>
  )
}

/* ---------- Section Header ---------- */
function SectionHeader({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <span className="text-accent-cyan">{icon}</span>
      <h2 className="text-lg font-semibold font-display text-text-primary">{title}</h2>
    </div>
  )
}

/* ---------- Settings Page ---------- */
export default function Settings() {
  // Profile state
  const [displayName, setDisplayName] = useState('Dev Studio')
  const [email, setEmail] = useState('studio@pixelforge.dev')
  const [bio, setBio] = useState('Game asset creator specializing in pixel art and 3D models. Building the next generation of game visuals with AI-powered tools.')

  // API state
  const [apiKey, setApiKey] = useState('pf-••••••••••••••••')
  const [defaultModel, setDefaultModel] = useState('pixelforge-v2')
  const [defaultResolution, setDefaultResolution] = useState('1024x1024')
  const [autoSave, setAutoSave] = useState(true)

  // Danger zone state
  const [confirmReset, setConfirmReset] = useState(false)

  // Storage
  const storagePercent = Math.round((mockUserStats.storageUsed / mockUserStats.storageLimit) * 100)

  const models = [
    { value: 'pixelforge-v1', label: 'PixelForge v1' },
    { value: 'pixelforge-v2', label: 'PixelForge v2' },
    { value: 'pixelcraft-pro', label: 'PixelCraft Pro' },
    { value: 'voxel-master', label: 'Voxel Master' },
  ]

  const resolutions = [
    { value: '512x512', label: '512x512' },
    { value: '1024x1024', label: '1024x1024' },
    { value: '2048x2048', label: '2048x2048' },
  ]

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      {/* Page Title */}
      <div className="animate-slide-up">
        <h1 className="text-2xl font-bold font-display text-text-primary">Settings</h1>
        <p className="text-text-secondary mt-1">Manage your account and application preferences</p>
      </div>

      {/* ========================= Profile Section ========================= */}
      <Card variant="default" padding="lg" className="animate-fade-in">
        <SectionHeader icon={<User className="w-5 h-5" />} title="Profile" />
        <div className="space-y-4">
          <Input
            label="Display Name"
            placeholder="Your display name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
          />
          <Input
            label="Email"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Textarea
            label="Bio"
            placeholder="Tell us about yourself..."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
          />
          <div className="flex justify-end pt-1">
            <Button variant="gradient" leftIcon={<Save className="w-4 h-4" />}>
              Save Changes
            </Button>
          </div>
        </div>
      </Card>

      {/* ==================== API Configuration Section ==================== */}
      <Card variant="default" padding="lg" className="animate-fade-in">
        <SectionHeader icon={<Key className="w-5 h-5" />} title="API Configuration" />
        <div className="space-y-4">
          {/* API Key */}
          <Input
            label="API Key"
            type="password"
            placeholder="Enter your API key"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
          />

          {/* Default Model */}
          <div className="w-full">
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Default Model</label>
            <div className="relative">
              <select
                value={defaultModel}
                onChange={(e) => setDefaultModel(e.target.value)}
                className="w-full px-4 py-2.5 bg-bg-input border border-border-primary rounded-lg text-text-primary appearance-none transition-all duration-200 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan/30 cursor-pointer"
              >
                {models.map((m) => (
                  <option key={m.value} value={m.value}>{m.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
            </div>
          </div>

          {/* Default Resolution */}
          <div className="w-full">
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Default Resolution</label>
            <div className="relative">
              <select
                value={defaultResolution}
                onChange={(e) => setDefaultResolution(e.target.value)}
                className="w-full px-4 py-2.5 bg-bg-input border border-border-primary rounded-lg text-text-primary appearance-none transition-all duration-200 focus:outline-none focus:border-accent-cyan focus:ring-1 focus:ring-accent-cyan/30 cursor-pointer"
              >
                {resolutions.map((r) => (
                  <option key={r.value} value={r.value}>{r.label}</option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
            </div>
          </div>

          {/* Auto-save Toggle */}
          <div className="flex items-center justify-between pt-1">
            <div>
              <p className="text-sm font-medium text-text-primary">Auto-save</p>
              <p className="text-xs text-text-muted mt-0.5">Automatically save generated assets to library</p>
            </div>
            <Toggle enabled={autoSave} onChange={setAutoSave} />
          </div>
        </div>
      </Card>

      {/* ===================== Storage Section ===================== */}
      <Card variant="default" padding="lg" className="animate-fade-in">
        <SectionHeader icon={<Database className="w-5 h-5" />} title="Storage" />
        <div className="space-y-4">
          {/* Usage Stats */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-text-secondary">
              <span className="text-text-primary font-medium">{formatBytes(mockUserStats.storageUsed)}</span> used of {formatBytes(mockUserStats.storageLimit)}
            </span>
            <span className="text-text-muted">{storagePercent}%</span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2.5 bg-bg-tertiary rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${Math.min(storagePercent, 100)}%`,
                background: 'linear-gradient(90deg, #00f0ff, #7c3aed)',
              }}
            />
          </div>

          <div className="flex justify-end pt-1">
            <Button variant="ghost" leftIcon={<RotateCcw className="w-4 h-4" />}>
              Clear Cache
            </Button>
          </div>
        </div>
      </Card>

      {/* ===================== Danger Zone Section ===================== */}
      <Card
        variant="default"
        padding="lg"
        className="animate-fade-in border-accent-red/30"
      >
        <SectionHeader icon={<AlertTriangle className="w-5 h-5 text-accent-red" />} title="Danger Zone" />
        <div className="space-y-4">
          <div className="p-3 rounded-lg bg-accent-red/5 border border-accent-red/10">
            <p className="text-sm text-text-secondary leading-relaxed">
              Resetting all data will permanently delete all your assets, collections, generation history, and preferences. This action cannot be undone.
            </p>
          </div>

          {!confirmReset ? (
            <div className="flex justify-end">
              <Button variant="danger" onClick={() => setConfirmReset(true)}>
                Reset All Data
              </Button>
            </div>
          ) : (
            <div className="flex items-center justify-end gap-3">
              <span className="text-xs text-accent-red font-medium">Are you sure?</span>
              <Button variant="ghost" onClick={() => setConfirmReset(false)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={() => setConfirmReset(false)}>
                Confirm Reset
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
