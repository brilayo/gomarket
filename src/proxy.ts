import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Runs on the server before /dashboard and /admin pages load.
 *  - Keeps the Supabase login session fresh.
 *  - Sends logged-out visitors to /login.
 *  - Blocks suspended accounts.
 *  - Only lets admins into /admin.
 *
 * This is the first gate. The real lock is the database security rules in
 * supabase/migrations, which apply even if someone bypasses the website.
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    }
  );

  const { pathname } = request.nextUrl;
  const redirectTo = (path: string, params: Record<string, string> = {}) => {
    const url = request.nextUrl.clone();
    url.pathname = path;
    url.search = '';
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
    const redirect = NextResponse.redirect(url);
    // carry over any refreshed auth cookies
    response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
    return redirect;
  };

  // getUser() checks the session with Supabase, so a forged cookie won't pass.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return redirectTo('/login', { next: pathname });
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('role, status')
    .eq('id', user.id)
    .maybeSingle();

  if (profile && (profile.status === 'suspended' || profile.status === 'deleted')) {
    await supabase.auth.signOut();
    return redirectTo('/login', { suspended: '1' });
  }

  if (pathname.startsWith('/admin') && profile?.role !== 'admin') {
    return redirectTo('/', {});
  }

  return response;
}

export const config = {
  matcher: ['/dashboard/:path*', '/admin/:path*'],
};
