'use client'

import { Link } from '@/i18n/routing'
import { Github } from 'lucide-react'
import { useTranslations } from 'next-intl'

export default function Footer() {
  const t = useTranslations('footer');
  return (
    <footer className="bg-gray-50 mt-12">
      <div className="container mx-auto px-4 py-8">
        {/* Main Footer Content */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-6 md:space-y-0 mb-6">
          {/* Left: Brand and Description */}
          <div className="text-left max-w-md">
            <h3 className="text-lg font-normal text-gray-600 mb-2">
              Video to Frames
            </h3>
            <p className="text-gray-500 text-xs mb-3">
              {t('description')}
            </p>
            <div className="flex space-x-3">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-600 transition-colors">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Links */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-xs">
            <Link href="/privacy" className="text-gray-600 hover:text-gray-900 transition-colors">
              {t('privacyPolicy')}
            </Link>
            <Link href="/terms" className="text-gray-600 hover:text-gray-900 transition-colors">
              {t('termsOfUse')}
            </Link>
            <Link href="/media-partner" className="text-gray-600 hover:text-gray-900 transition-colors">
              {t('mediaPartner')}
            </Link>
          </div>
        </div>

        {/* Bottom: Copyright */}
        <div className="border-t border-gray-200 pt-4 text-center text-gray-500 text-xs">
          <p>{t('copyright')}</p>
        </div>
      </div>
    </footer>
  )
}

