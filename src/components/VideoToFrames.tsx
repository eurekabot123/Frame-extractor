'use client'

import { useState, useRef } from 'react'
import { Upload, Download, Loader2, Play, X, Image as ImageIcon } from 'lucide-react'
import { useTranslations } from 'next-intl'

interface Frame {
  name: string
  url: string
}

export default function VideoToFrames() {
  const t = useTranslations('videoToFrames')
  
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [videoPreview, setVideoPreview] = useState<string | null>(null)
  const [fps, setFps] = useState(1)
  const [processing, setProcessing] = useState(false)
  const [frames, setFrames] = useState<Frame[]>([])
  const [isDragging, setIsDragging] = useState(false)
  
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Handle video file selection
  const handleVideoSelect = (file: File) => {
    if (!file) return

    if (!file.type.startsWith('video/')) {
      alert(t('errors.invalidFileType'))
      return
    }

    const maxSize = 1024 * 1024 * 1024 // 1GB
    if (file.size > maxSize) {
      alert(t('errors.fileTooLarge'))
      return
    }

    setVideoFile(file)
    setVideoPreview(URL.createObjectURL(file))
    setFrames([])
  }

  // Extract frames - Basic implementation
  const extractFrames = async () => {
    if (!videoFile) return

    setProcessing(true)
    setFrames([])

    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Demo: Create placeholder frames
    const demoFrames: Frame[] = Array.from({ length: 3 }, (_, i) => ({
      name: `frame_${i + 1}.png`,
      url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2VlZSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjQiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5EZW1vIEZyYW1lPC90ZXh0Pjwvc3ZnPg=='
    }))

    setFrames(demoFrames)
    setProcessing(false)
  }

  // Download single frame
  const downloadFrame = (frame: Frame) => {
    const a = document.createElement('a')
    a.href = frame.url
    a.download = frame.name
    a.click()
  }

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const file = e.dataTransfer.files[0]
    if (file) {
      handleVideoSelect(file)
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleVideoSelect(file)
    }
  }

  const removeVideo = () => {
    setVideoFile(null)
    setVideoPreview(null)
    setFrames([])
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 pt-4 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6">
        {/* Left Panel - Upload & Settings */}
        <div className="space-y-4">
          {/* Upload Area */}
          <div className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="mb-3">
              <h3 className="text-base font-medium text-gray-700">{t('upload.title')}</h3>
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              onChange={handleFileInputChange}
              className="hidden"
            />

            {videoPreview ? (
              <div className="relative">
                <video
                  src={videoPreview}
                  controls
                  className="w-full max-h-[240px] rounded-lg bg-black object-contain"
                />
                <button
                  onClick={removeVideo}
                  className="absolute top-1 right-1 p-1.5 bg-black/60 hover:bg-black/80 rounded-full transition-colors z-10"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
                <div className="mt-2 text-xs text-gray-500 truncate">
                  {videoFile?.name}
                </div>
              </div>
            ) : (
              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                  isDragging
                    ? 'border-gray-900 bg-gray-50'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Upload className="w-8 h-8 mx-auto mb-3 text-gray-400" />
                <p className="text-sm text-gray-700 mb-2">{t('upload.dropzone')}</p>
                <p className="text-xs text-gray-500">{t('upload.supportedFormats')}</p>
              </div>
            )}
          </div>

          {/* Settings */}
          {videoFile && (
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <h3 className="text-base font-medium text-gray-700 mb-3">{t('settings.title')}</h3>
              
              {/* FPS Selector */}
              <div className="mb-3">
                <label className="block text-xs text-gray-600 mb-2">
                  {t('settings.fps')}: {fps} FPS
                </label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={fps}
                  onChange={(e) => setFps(Number(e.target.value))}
                  className="w-full"
                />
              </div>

              {/* Extract Button */}
              <button
                onClick={extractFrames}
                disabled={processing}
                className="w-full mt-4 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-lg text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {processing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t('actions.processing')}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>{t('actions.extract')}</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Right Panel - Results */}
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-gray-700">
              {t('results.title')} ({frames.length})
            </h3>
          </div>

          {frames.length === 0 && !processing ? (
            <div className="flex flex-col items-center justify-center h-96 text-gray-400">
              <ImageIcon className="w-16 h-16 mb-4 opacity-30" />
              <p className="text-sm text-gray-500">{t('results.empty')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-3 max-h-[600px] overflow-y-auto pr-2">
              {frames.map((frame, index) => (
                <div
                  key={index}
                  className="relative group bg-gray-50 rounded-lg overflow-hidden border border-gray-200"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={frame.url}
                    alt={frame.name}
                    className="w-full h-auto aspect-video object-cover"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                      onClick={() => downloadFrame(frame)}
                      className="px-3 py-2 bg-white hover:bg-gray-100 rounded-lg transition-colors flex items-center space-x-1.5 text-gray-900"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span className="text-xs">{t('actions.download')}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
