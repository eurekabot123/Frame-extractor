import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import '../globals.css'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, getTranslations } from 'next-intl/server'
import { routing } from '@/i18n/routing';
import { notFound } from 'next/navigation'

// 动态生成 metadata，根据语言设置 canonical 和 hreflang
export async function generateMetadata({ 
  params: { locale } 
}: { 
  params: { locale: string } 
}): Promise<Metadata> {
  const baseUrl = 'https://videotoframes.com'
  
  // 根据 locale 生成正确的 canonical URL
  const canonicalUrl = locale === 'en' 
    ? `${baseUrl}/`
    : `${baseUrl}/${locale}/`
  
  // 获取翻译用于默认的 title 和 description
  const t = await getTranslations({ locale, namespace: 'home' })
  
  return {
    metadataBase: new URL(baseUrl),
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'en': `${baseUrl}/`,
        'zh': `${baseUrl}/zh/`,
        'zh-TW': `${baseUrl}/zh-TW/`,
        'ja': `${baseUrl}/ja/`,
        'ko': `${baseUrl}/ko/`,
        'hi': `${baseUrl}/hi/`,
        'ru': `${baseUrl}/ru/`,
        'de': `${baseUrl}/de/`,
        'es': `${baseUrl}/es/`,
        'fr': `${baseUrl}/fr/`,
        'it': `${baseUrl}/it/`,
        'pt': `${baseUrl}/pt/`,
        'pl': `${baseUrl}/pl/`,
        'ar': `${baseUrl}/ar/`,
        'id': `${baseUrl}/id/`,
        'fil': `${baseUrl}/fil/`,
        'vi': `${baseUrl}/vi/`,
        'x-default': `${baseUrl}/`,
      } as Record<string, string>,
    },
  }
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#ffffff',
}

export default async function RootLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode
  params: { locale: string };
}) {
  // 验证语言设置
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  // 获取翻译消息
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        {/* Favicon and App Icons */}
        <link rel="icon" type="image/x-icon" href="/logo/logo/favicon.ico" />
        <link rel="icon" type="image/png" sizes="16x16" href="/logo/logo/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/logo/logo/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/logo/logo/apple-touch-icon.png" />
        <link rel="manifest" href="/logo/logo/site.webmanifest" />
        
        {/* DNS Prefetch & Preconnect for Performance */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://unpkg.com" />
        <link rel="dns-prefetch" href="https://unpkg.com" />

        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-2QMFWF97FP"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-2QMFWF97FP');
        `}
        </Script>
      </head>
      <body className="antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  )
}

