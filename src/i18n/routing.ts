import {defineRouting} from 'next-intl/routing';
import {createNavigation} from 'next-intl/navigation';

export const routing = defineRouting({
  // Supported languages
  locales: ['en', 'zh'],

  // Default language
  defaultLocale: 'en',

  // Prefix strategy
  localePrefix: 'as-needed',

  // Route mapping
  pathnames: {
    '/': '/',
    '/privacy': '/privacy',
    '/terms': '/terms',
    '/media-partner': '/media-partner',
  }
} as const);

// Export navigation utilities
export const {Link, redirect, usePathname, useRouter, getPathname} =
  createNavigation(routing);
