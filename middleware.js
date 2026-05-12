// middleware.js
// Letakkan di ROOT project: D:\sijimat\middleware.js

import { NextResponse } from 'next/server'

export function middleware(request) {
  const session = request.cookies.get('session')
  const role = request.cookies.get('session_role')?.value
  const pathname = request.nextUrl.pathname

  if (!session) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  // Hanya admin yang boleh akses dashboard
  const isAdminDashboard = pathname === '/dashboard' || pathname.startsWith('/dashboard/')
  if (isAdminDashboard && role !== 'admin') {
    return NextResponse.redirect(new URL('/dashboard-user', request.url))
  }

  // Halaman daftar imam hanya untuk role imam/admin
  if (pathname.startsWith('/daftar-imam') && role !== 'imam' && role !== 'admin') {
    return NextResponse.redirect(new URL('/dashboard-user', request.url))
  }

  return NextResponse.next()
}

// Proteksi /dashboard DAN /daftar-imam
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/dashboard-user',
    '/dashboard-user/:path*',
    '/daftar-imam',
    '/daftar-imam/:path*',
  ],
}
