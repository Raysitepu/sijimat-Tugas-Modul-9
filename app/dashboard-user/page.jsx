import Link from 'next/link'
import { cookies } from 'next/headers'

export default function UserDashboardPage() {
  const role = cookies().get('session_role')?.value || 'user'
  const canAccessImamForm = role === 'imam' || role === 'admin'

  return (
    <main style={{ minHeight: '100vh', background: '#f9fafb', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <div style={{
          background: 'white',
          borderRadius: '14px',
          padding: '1.5rem',
          border: '1px solid #e5e7eb',
        }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#111827', marginBottom: '0.5rem' }}>
            👋 Dashboard User
          </h1>
          <p style={{ color: '#6b7280', marginBottom: '1.25rem' }}>
            Selamat datang. Ini adalah dashboard untuk pengguna biasa.
          </p>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link
              href="/jadwal"
              style={{
                padding: '0.55rem 1rem',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
                color: '#111827',
                textDecoration: 'none',
                fontWeight: '600',
                fontSize: '0.9rem',
              }}
            >
              Lihat Jadwal
            </Link>

            {canAccessImamForm && (
              <Link
                href="/daftar-imam"
                style={{
                  padding: '0.55rem 1rem',
                  borderRadius: '8px',
                  background: '#059669',
                  color: 'white',
                  textDecoration: 'none',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                }}
              >
                Daftar Imam
              </Link>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
