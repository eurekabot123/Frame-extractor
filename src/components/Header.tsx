'use client'

import { Link, usePathname } from '@/i18n/routing'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import { useTranslations } from 'next-intl'

const LanguageSwitcher = dynamic(() => import("./LanguageSwitcher"), {
  ssr: false,
})

export default function Header() {
  const t = useTranslations('header');


  return (
    <>
    <header className="fixed top-0 left-0 right-0 z-[60] bg-white/95 backdrop-blur-sm">
      <nav className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="relative w-8 h-8 group-hover:scale-110 transition-transform">
              <Image 
                src="/logo/logo/android-chrome-192x192.png" 
                alt="Video to Frames Logo" 
                width={32} 
                height={32}
                className="rounded-lg"
              />
            </div>
            <span className="text-lg font-normal text-gray-600">
              Video to Frames
            </span>
          </Link>

          {/* Feedback & 语言切换器 */}
          <div className='flex items-center space-x-3'>
            <button 
              className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 hover:border-gray-400 rounded-lg transition-colors"
              onClick={() => {
                // Feedback功能待实现
              }}
            >
              {t('feedback')}
            </button>
            <LanguageSwitcher />
          </div>
        </div>
      </nav>
    </header>

  </>
  )
}


