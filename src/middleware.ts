import createIntlMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// 创建 next-intl 中间件
const intlMiddleware = createIntlMiddleware({
  // 保持原有的路由配置
  ...routing,
  // 禁用自动语言检测
  localeDetection: false,
  // 不对默认语言（英语）添加前缀
  localePrefix: "as-needed",
});

export default intlMiddleware;

export const config = {
  matcher: [
    // 匹配所有路径除了
    "/((?!api|_next/static|_next/image|favicon.ico|logo|partners).*)",
    // 多语言路径 - 支持17种语言
    "/(zh|zh-TW|ja|ko|hi|ru|de|es|pt|ar|id|fr|fil|vi|pl|it)/:path*",
  ],
};
