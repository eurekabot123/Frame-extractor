import {getRequestConfig} from 'next-intl/server';
import {routing} from './routing';

export default getRequestConfig(async ({requestLocale}) => {
  // 获取当前请求的语言设置
  let locale = await requestLocale;

  // 确保使用有效的语言设置
  if (!locale || !routing.locales.includes(locale as any)) {
    locale = routing.defaultLocale;
  }

  // 加载对应语言的翻译文件
  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
    // 添加时间格式化配置
    timeZone: 'Asia/Shanghai',
    // 添加数字格式化配置
    formats: {
      dateTime: {
        short: {
          day: 'numeric',
          month: 'short',
          year: 'numeric'
        }
      },
      number: {
        precise: {
          maximumFractionDigits: 2
        }
      }
    }
  };
}); 