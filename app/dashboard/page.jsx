// app/dashboard/page.jsx
// Dashboard admin — Server Component
// Menampilkan daftar imam + search + link ke form daftar

import { createClient } from '@supabase/supabase-js'
import DashboardClient from '../../components/DashboardClient'
import Link from 'next/link'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

export default async function DashboardPage({ searchParams }) {
  const query = searchParams?.q || ''

  let supabaseQuery = supabase
    .from('imam')
    .select('*')
    .order('created_at', { ascending: false })

  if (query) {
    supabaseQuery = supabaseQuery.ilike('nama', `%${query}%`)
  }

  const { data: imams } = await supabaseQuery

  return (
    <main style={{ minHeight: '100vh', background: '#f9fafb', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.6rem', fontWeight: '700', color: '#111' }}>
              🌙 Dashboard SiJimat
            </h1>
            <p style={{ color: '#6b7280', fontSize: '0.875rem' }}>
              {imams?.length || 0} imam terdaftar
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            {/* Tombol tambah imam */}
            <Link
              href="/daftar-imam"
              style={{
                padding: '0.5rem 1rem', borderRadius: '8px',
                background: '#059669', color: 'white',
                textDecoration: 'none', fontSize: '0.875rem', fontWeight: '600',
              }}
            >
              + Daftar Imam
            </Link>

            {/* Tombol keluar */}
            <a
              href="/api/logout"
              style={{
                padding: '0.5rem 1rem', borderRadius: '8px',
                border: '1px solid #e5e7eb', color: '#6b7280',
                textDecoration: 'none', fontSize: '0.875rem',
              }}
            >
              Keluar
            </a>
          </div>
        </div>

        {/* Client Component untuk search + delete */}
        <DashboardClient imams={imams || []} query={query} />
      </div>
    </main>
  )
}
