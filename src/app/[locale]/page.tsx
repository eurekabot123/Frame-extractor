import Header from '@/components/Header'
import Footer from '@/components/Footer'
import LazyVideoToFrames from '@/components/LazyVideoToFrames'
import FAQ from '@/components/FAQ'
import { getTranslations } from 'next-intl/server'
import type { Metadata } from 'next'

export async function generateMetadata({ 
  params: { locale } 
}: { 
  params: { locale: string } 
}): Promise<Metadata> {
  const t = await getTranslations('home')
  const baseUrl = 'https://videotoframes.com'
  
  const canonicalUrl = locale === 'en' 
    ? `${baseUrl}/`
    : `${baseUrl}/${locale}/`
  
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en': `${baseUrl}/`,
        'x-default': `${baseUrl}/`,
      },
    },
  }
}

export default async function Home() {
  const t = await getTranslations('home')
  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-4 px-4">
        <div className="container mx-auto text-center space-y-2">
          <h1 className="text-2xl md:text-3xl font-medium leading-tight text-gray-700">
            Video to Frames
          </h1>
          
          <p className="text-sm text-gray-500 max-w-2xl mx-auto">
            {t('hero.description')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            <span className="px-2.5 py-1 bg-gray-100 rounded-full text-xs font-normal text-gray-600">
              {t('hero.badge1')}
            </span>
            <span className="px-2.5 py-1 bg-gray-100 rounded-full text-xs font-normal text-gray-600">
              {t('hero.badge2')}
            </span>
            <span className="px-2.5 py-1 bg-gray-100 rounded-full text-xs font-normal text-gray-600">
              {t('hero.badge3')}
            </span>
          </div>
        </div>
      </section>

      {/* Video to Frames Tool */}
      <section className="py-8">
        <LazyVideoToFrames />
      </section>

      {/* Features Section */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-medium mb-2 text-gray-600">
              {t('features.title')}
            </h2>
            <p className="text-gray-500 text-sm">
              {t('features.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-2xl p-4 transition-all">
              <div className="text-2xl mb-2">🎬</div>
              <h3 className="text-base font-normal mb-1.5 text-gray-600">{t('features.feature1Title')}</h3>
              <p className="text-gray-500 text-sm">{t('features.feature1Desc')}</p>
            </div>

            <div className="bg-white rounded-2xl p-4 transition-all">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="text-base font-normal mb-1.5 text-gray-600">{t('features.feature2Title')}</h3>
              <p className="text-gray-500 text-sm">{t('features.feature2Desc')}</p>
            </div>

            <div className="bg-white rounded-2xl p-4 transition-all">
              <div className="text-2xl mb-2">🔒</div>
              <h3 className="text-base font-normal mb-1.5 text-gray-600">{t('features.feature3Title')}</h3>
              <p className="text-gray-500 text-sm">{t('features.feature3Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-12 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-medium mb-2 text-gray-600">
              {t('useCases.title')}
            </h2>
            <p className="text-gray-500 text-sm">
              {t('useCases.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gray-50 rounded-2xl p-4 transition-all">
              <h3 className="text-base font-normal mb-1.5 text-gray-600">{t('useCases.case1Title')}</h3>
              <p className="text-gray-500 text-sm">{t('useCases.case1Desc')}</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 transition-all">
              <h3 className="text-base font-normal mb-1.5 text-gray-600">{t('useCases.case2Title')}</h3>
              <p className="text-gray-500 text-sm">{t('useCases.case2Desc')}</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 transition-all">
              <h3 className="text-base font-normal mb-1.5 text-gray-600">{t('useCases.case3Title')}</h3>
              <p className="text-gray-500 text-sm">{t('useCases.case3Desc')}</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 transition-all">
              <h3 className="text-base font-normal mb-1.5 text-gray-600">{t('useCases.case4Title')}</h3>
              <p className="text-gray-500 text-sm">{t('useCases.case4Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-medium mb-2 text-gray-600">
              {t('howItWorks.title')}
            </h2>
            <p className="text-gray-500 text-sm">
              {t('howItWorks.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-gray-500 rounded-full flex items-center justify-center text-lg font-normal mx-auto text-white">
                1
              </div>
              <h3 className="text-base font-normal text-gray-600">{t('howItWorks.step1Title')}</h3>
              <p className="text-gray-500 text-sm">{t('howItWorks.step1Desc')}</p>
            </div>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-gray-500 rounded-full flex items-center justify-center text-lg font-normal mx-auto text-white">
                2
              </div>
              <h3 className="text-base font-normal text-gray-600">{t('howItWorks.step2Title')}</h3>
              <p className="text-gray-500 text-sm">{t('howItWorks.step2Desc')}</p>
            </div>

            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-gray-500 rounded-full flex items-center justify-center text-lg font-normal mx-auto text-white">
                3
              </div>
              <h3 className="text-base font-normal text-gray-600">{t('howItWorks.step3Title')}</h3>
              <p className="text-gray-500 text-sm">{t('howItWorks.step3Desc')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQ />

      <Footer />
    </main>
  )
}
