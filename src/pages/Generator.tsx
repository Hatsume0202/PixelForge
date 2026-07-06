import { useGeneratorStore } from '@/stores/useGeneratorStore'
import { styleOptions, modelOptions, formatRelativeTime } from '@/data/mockData'
import type { StyleType, AIModel } from '@/types'
import { Button } from '@/components/common/Button'
import { Card } from '@/components/common/Card'
import { Textarea, Input } from '@/components/common/Input'
import { Badge } from '@/components/common/Badge'
import {
  Wand2,
  Sparkles,
  Image,
  Grid3x3,
  Box,
  Square,
  Palette,
  Pen,
  Boxes,
  Droplets,
  Sliders,
  Hash,
  RotateCcw,
  AlertCircle,
  CheckCircle2,
  Clock,
  Loader2,
} from 'lucide-react'

const styleIcons: Record<string, React.ReactNode> = {
  pixelart: <Grid3x3 className="w-5 h-5" />,
  lowpoly: <Box className="w-5 h-5" />,
  flat: <Square className="w-5 h-5" />,
  realistic: <Image className="w-5 h-5" />,
  anime: <Palette className="w-5 h-5" />,
  vector: <Pen className="w-5 h-5" />,
  voxel: <Boxes className="w-5 h-5" />,
  watercolor: <Droplets className="w-5 h-5" />,
}

const statusConfig: Record<
  string,
  { icon: React.ReactNode; badge: 'green' | 'cyan' | 'red' | 'default'; label: string }
> = {
  completed: {
    icon: <CheckCircle2 className="w-4 h-4 text-accent-green" />,
    badge: 'green',
    label: 'Completed',
  },
  generating: {
    icon: <Loader2 className="w-4 h-4 text-accent-cyan animate-spin" />,
    badge: 'cyan',
    label: 'Generating',
  },
  queued: {
    icon: <Clock className="w-4 h-4 text-text-muted" />,
    badge: 'default',
    label: 'Queued',
  },
  failed: {
    icon: <AlertCircle className="w-4 h-4 text-accent-red" />,
    badge: 'red',
    label: 'Failed',
  },
}

export default function Generator() {
  const {
    prompt,
    negativePrompt,
    selectedStyle,
    selectedModel,
    generationHistory,
    isGenerating,
    width,
    height,
    guidanceScale,
    seed,
    setPrompt,
    setNegativePrompt,
    setStyle,
    setModel,
    setDimensions,
    setGuidanceScale,
    setSeed,
    generate,
  } = useGeneratorStore()

  const isGenerateDisabled = !prompt.trim() || isGenerating

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-6 animate-slide-up">
        <div>
          <h1 className="text-2xl font-bold font-display text-text-primary">
            AI Asset Generator
          </h1>
          <p className="text-text-secondary mt-1">
            Generate game assets with AI-powered diffusion models.
          </p>
        </div>
        <Badge variant="cyan" size="md">
          <Wand2 className="w-3.5 h-3.5" />
          {selectedModel.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
        </Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left Column: Prompt + Settings (3/5) */}
        <div className="lg:col-span-3 space-y-6">
          {/* Prompt Section */}
          <Card padding="lg" className="animate-slide-up">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">
                  Prompt <span className="text-accent-red">*</span>
                </label>
                <Textarea
                  placeholder="Describe the asset you want to generate..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={4}
                  className="resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">
                  Negative Prompt
                </label>
                <Textarea
                  placeholder="What to avoid in the generation..."
                  value={negativePrompt}
                  onChange={(e) => setNegativePrompt(e.target.value)}
                  rows={2}
                  className="resize-none"
                />
              </div>
            </div>
          </Card>

          {/* Style Selector */}
          <Card padding="lg" className="animate-slide-up">
            <h2 className="text-sm font-semibold font-display text-text-primary mb-3">
              Art Style
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {styleOptions.map((style) => {
                const isSelected = selectedStyle === style.id
                return (
                  <button
                    key={style.id}
                    onClick={() => setStyle(style.id as StyleType)}
                    className={`
                      flex flex-col items-center gap-2 p-3 rounded-xl border
                      transition-all duration-200 cursor-pointer text-center
                      ${isSelected
                        ? 'bg-accent-cyan/10 border-accent-cyan/40 text-accent-cyan shadow-lg shadow-accent-cyan/5'
                        : 'bg-bg-card border-border-primary text-text-secondary hover:border-border-secondary hover:bg-bg-elevated/50'
                      }
                    `}
                  >
                    <span
                      className={
                        isSelected ? 'text-accent-cyan' : 'text-text-muted'
                      }
                    >
                      {styleIcons[style.id] || <Image className="w-5 h-5" />}
                    </span>
                    <span className="text-xs font-medium">{style.name}</span>
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Model Selector */}
          <Card padding="lg" className="animate-slide-up">
            <h2 className="text-sm font-semibold font-display text-text-primary mb-3">
              AI Model
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {modelOptions.map((model) => {
                const isSelected = selectedModel === model.id
                return (
                  <button
                    key={model.id}
                    onClick={() => setModel(model.id as AIModel)}
                    className={`
                      flex items-start gap-3 p-4 rounded-xl border text-left
                      transition-all duration-200 cursor-pointer
                      ${isSelected
                        ? 'bg-accent-purple/10 border-accent-purple/40 shadow-lg shadow-accent-purple/5'
                        : 'bg-bg-card border-border-primary text-text-secondary hover:border-border-secondary hover:bg-bg-elevated/50'
                      }
                    `}
                  >
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-lg border ${
                        isSelected
                          ? 'bg-accent-purple/10 border-accent-purple/20 text-accent-purple'
                          : 'bg-bg-tertiary border-border-primary text-text-muted'
                      }`}
                    >
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-medium ${
                          isSelected ? 'text-accent-purple' : 'text-text-primary'
                        }`}
                      >
                        {model.name}
                      </p>
                      <p className="text-xs text-text-muted mt-0.5">
                        {model.description}
                      </p>
                      <p className="text-xs text-text-muted mt-0.5">
                        Max: {model.maxResolution}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </Card>

          {/* Settings: Dimensions, Guidance, Seed */}
          <Card padding="lg" className="animate-slide-up">
            <div className="flex items-center gap-2 mb-4">
              <Sliders className="w-4 h-4 text-text-muted" />
              <h2 className="text-sm font-semibold font-display text-text-primary">
                Advanced Settings
              </h2>
            </div>

            <div className="space-y-4">
              {/* Dimensions */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">
                  Dimensions
                </label>
                <div className="flex items-center gap-3">
                  <Input
                    type="number"
                    min={64}
                    max={2048}
                    step={64}
                    value={width}
                    onChange={(e) =>
                      setDimensions(Math.max(64, Number(e.target.value)), height)
                    }
                    className="w-full"
                  />
                  <span className="text-text-muted text-sm font-medium">x</span>
                  <Input
                    type="number"
                    min={64}
                    max={2048}
                    step={64}
                    value={height}
                    onChange={(e) =>
                      setDimensions(width, Math.max(64, Number(e.target.value)))
                    }
                    className="w-full"
                  />
                </div>
              </div>

              {/* Guidance Scale */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium text-text-secondary">
                    Guidance Scale
                  </label>
                  <span className="text-xs font-mono text-accent-cyan">
                    {guidanceScale.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={20}
                  step={0.5}
                  value={guidanceScale}
                  onChange={(e) => setGuidanceScale(Number(e.target.value))}
                  className="w-full accent-accent-cyan cursor-pointer"
                />
                <div className="flex justify-between text-xs text-text-muted mt-1">
                  <span>1 (Creative)</span>
                  <span>20 (Precise)</span>
                </div>
              </div>

              {/* Seed */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">
                  Seed <span className="text-text-muted font-normal">(optional)</span>
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative flex-1">
                    <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                    <Input
                      type="number"
                      placeholder="Random"
                      value={seed ?? ''}
                      onChange={(e) =>
                        setSeed(e.target.value ? Number(e.target.value) : null)
                      }
                      className="pl-9"
                    />
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSeed(null)}
                    leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                  >
                    Reset
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Generate Button */}
          <div className="animate-slide-up">
            <Button
              variant="gradient"
              size="lg"
              className="w-full"
              disabled={isGenerateDisabled}
              isLoading={isGenerating}
              leftIcon={!isGenerating ? <Wand2 className="w-5 h-5" /> : undefined}
              onClick={generate}
            >
              {isGenerating ? 'Generating...' : 'Generate Asset'}
            </Button>
            {isGenerating && (
              <div className="mt-3">
                <div className="w-full h-2 bg-bg-tertiary rounded-full overflow-hidden">
                  <div className="h-full bg-linear-to-r from-accent-cyan to-accent-purple rounded-full animate-cyber-scan" />
                </div>
                <p className="text-xs text-text-muted text-center mt-1.5">
                  Generating your asset...
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Generation History (2/5) */}
        <div className="lg:col-span-2 space-y-4 animate-slide-up">
          <Card padding="lg">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-semibold font-display text-text-primary">
                Generation History
              </h2>
              <Badge variant="default" size="sm">
                {generationHistory.length}
              </Badge>
            </div>

            {generationHistory.length === 0 ? (
              <div className="text-center py-12">
                <Wand2 className="w-10 h-10 text-text-muted mx-auto mb-3" />
                <p className="text-sm text-text-muted">No generations yet</p>
                <p className="text-xs text-text-muted mt-1">
                  Your generated assets will appear here
                </p>
              </div>
            ) : (
              <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1 -mr-1">
                {generationHistory.map((job) => {
                  const status = statusConfig[job.status] || statusConfig.queued
                  return (
                    <div
                      key={job.id}
                      className="bg-bg-secondary border border-border-primary rounded-xl p-3 hover:border-border-secondary transition-colors"
                    >
                      {/* Status and Timestamp */}
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant={status.badge} size="sm">
                          {status.icon}
                          {status.label}
                        </Badge>
                        <span className="text-xs text-text-muted">
                          {formatRelativeTime(job.createdAt)}
                        </span>
                      </div>

                      {/* Prompt */}
                      <p className="text-sm text-text-primary line-clamp-2 mb-2">
                        {job.prompt}
                      </p>

                      {/* Style + Model Tags */}
                      <div className="flex items-center flex-wrap gap-1.5 mb-2">
                        <Badge variant="default" size="sm">
                          {job.style}
                        </Badge>
                        <Badge variant="default" size="sm">
                          {job.model}
                        </Badge>
                      </div>

                      {/* Progress Bar (for generating/queued) */}
                      {(job.status === 'generating' || job.status === 'queued') && (
                        <div className="mt-2">
                          <div className="w-full h-1.5 bg-bg-tertiary rounded-full overflow-hidden">
                            <div
                              className="h-full bg-accent-cyan rounded-full transition-all duration-500"
                              style={{ width: `${job.progress}%` }}
                            />
                          </div>
                          <p className="text-xs text-text-muted mt-0.5">
                            {job.progress}%
                          </p>
                        </div>
                      )}

                      {/* Completed Image Link */}
                      {job.status === 'completed' && job.imageUrl && (
                        <div className="mt-2">
                          <img
                            src={job.imageUrl}
                            alt={job.prompt}
                            className="w-full h-32 object-cover rounded-lg border border-border-primary"
                          />
                        </div>
                      )}

                      {/* Error Message */}
                      {job.status === 'failed' && job.error && (
                        <p className="text-xs text-accent-red mt-1">{job.error}</p>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}
