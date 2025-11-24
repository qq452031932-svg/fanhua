import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';
import { updateSession } from './lib/supabase/middleware';
import { NextResponse, type NextRequest } from 'next/server';

const intlMiddleware = createMiddleware(routing);

/**
 * Middleware for internationalization and authentication
 * Handles locale detection, routing, and Supabase session refresh
 */
export async function middleware(request: NextRequest) {
  // First, refresh Supabase session to keep auth cookies in sync
  const supabaseResponse = await updateSession(request);

  // Hide internal pages unless explicitly enabled
  // Normalize pathname by stripping a leading locale segment if present
  const { pathname } = request.nextUrl;
  const normalizedPath = (() => {
    const segments = pathname.split('/');
    // segments[0] = '' (leading slash), segments[1] may be locale
    const maybeLocale = segments[1];
    if (routing.locales?.includes?.(maybeLocale as any)) {
      return '/' + segments.slice(2).join('/');
    }
    return pathname;
  })();

  // Blacklist: block access for these path prefixes (locale-agnostic)
  // Use plain path strings and prefix matching for filtering
  const blacklistedPrefixes: string[] = [
    // '/demo/image-generator',
  ];

  // If a route is blacklisted, serve 404 (and propagate Supabase cookies if any)
  const isBlacklisted = blacklistedPrefixes.some((prefix) =>
    normalizedPath === prefix || normalizedPath.startsWith(prefix + '/')
  );
  if (isBlacklisted) {
    // Redirect to a non-existent route under the current locale
    // so Next.js renders our segment's not-found.tsx UI.
    const url = request.nextUrl.clone();
    const segments = url.pathname.split('/');
    const maybeLocale = segments[1];
    const locale = (routing.locales as readonly string[]).includes(maybeLocale)
      ? maybeLocale
      : (routing as any).defaultLocale || 'en';

    url.pathname = `/${locale}/404`;
    const redirect = NextResponse.redirect(url);
    try {
      for (const cookie of supabaseResponse.cookies.getAll()) {
        redirect.cookies.set(cookie);
      }
    } catch {
      // Best-effort cookie propagation
    }
    return redirect;
  }

  // Then apply i18n middleware. IMPORTANT: propagate cookies set by Supabase.
  const i18nResponse = intlMiddleware(request);
  try {
    // NextResponse cookies API doesn't support setAll; copy individually
    for (const cookie of supabaseResponse.cookies.getAll()) {
      // set accepts a cookie object with name/value/options
      i18nResponse.cookies.set(cookie);
    }
  } catch {
    // Best-effort cookie propagation
  }
  return i18nResponse;
}

export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
