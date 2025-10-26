'use client'

import { useEffect, useState, useRef } from 'react'
import dynamic from 'next/dynamic'

// 动态导入，不在服务端加载
const VideoToFrames = dynamic(() => import('./VideoToFrames'), {
  loading: () => (
    <div className="w-full max-w-7xl mx-auto px-4">
      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 h-[500px] flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
          <p className="text-gray-600">Loading video processor...</p>
        </div>
      </div>
    </div>
  ),
  ssr: false
})

export default function LazyVideoToFrames() {
  const [shouldLoad, setShouldLoad] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // 使用 Intersection Observer 实现视口内加载
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      {
        rootMargin: '200px' // 提前 200px 开始加载
      }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef}>
      {shouldLoad ? (
        <VideoToFrames />
      ) : (
        <div className="w-full max-w-7xl mx-auto px-4">
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 h-[500px]" />
        </div>
      )}
    </div>
  )
}

