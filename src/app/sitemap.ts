import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://videotoframes.com'
  
  // 定义所有页面路径（当前只有主页）
  const pages = [
    { path: '', priority: 1, changeFrequency: 'weekly' as const },
  ]
  
  // 支持的所有语言
  const locales = ['en', 'ja', 'ko', 'hi', 'ru', 'de', 'es', 'pt', 'ar', 'id', 'fr']
  
  // 为每个页面生成所有语言版本
  const sitemapEntries: MetadataRoute.Sitemap = []
  
  pages.forEach(({ path, priority, changeFrequency }) => {
    locales.forEach((locale) => {
      // 英文版本不需要locale前缀，其他语言需要
      const url = locale === 'en' 
        ? `${baseUrl}${path}`
        : `${baseUrl}/${locale}${path}`
      
      sitemapEntries.push({
        url,
        lastModified: new Date(),
        changeFrequency,
        priority,
      })
    })
  })
  
  return sitemapEntries
}

