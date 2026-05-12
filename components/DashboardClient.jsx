'use client'
// components/DashboardClient.jsx
// Search (URL state) + Delete dengan Optimistic UI

import { useSearchParams, usePathname, useRouter } from 'next/navigation'
import { useOptimistic, useTransition } from 'react'
import { deleteImam } from '../app/dashboard/actions'

// Badge warna untuk ketersediaan
const badgeColor = {
  semua_malam: { bg: '#d1fae5', color: '#065f46', label: 'Semua Malam' },
  ganjil_saja: { bg: '#dbeafe', color: '#1e40af', label: 'Malam Ganjil' },
  genap_saja: { bg: '#fef9c3', color: '#854d0e', label: 'Malam Genap' },
  fleksibel: { bg: '#f3e8ff', color: '#6b21a8', label: 'Fleksibel' },
}

export default function DashboardClient({ imams, query }) {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const { replace } = useRouter()
  const [isPending, startTransition] = useTransition()

  // ✅ Optimistic UI — hapus item dari UI sebelum server selesai
  const [optimisticImams, removeOptimistic] = useOptimistic(
    imams,
    (currentImams, deletedId) => currentImams.filter((imam) => imam.id !== deletedId)
  )

  // ✅ URL sebagai state untuk search
  function handleSearch(e) {
    const term = e.target.value
    const params = new URLSearchParams(searchParams)

    if (term) {
      params.set('q', term)
    } else {
      params.delete('q')
    }

    // Ganti URL tanpa reload penuh
    replace(`${pathname}?${params.toString()}`)
  }

  // ✅ Delete dengan Optimistic UI
  async function handleDelete(id) {
    if (!confirm('Yakin hapus data imam ini?')) return

    startTransition(async () => {
      // UI langsung berubah (optimistic)
      removeOptimistic(id)
      // Server Action berjalan di background
      await deleteImam(id)
    })
  }

  return (
    <div>
      {/* Search Bar */}
      <div style={{ position: 'relative', marginBottom: '1.5rem' }}>
        <span style={{
          position: 'absolute', left: '12px', top: '50%',
          transform: 'translateY(-50%)', fontSize: '1rem',
        }}>🔍</span>
        <input
          type="text"
          placeholder="Cari nama imam..."
          defaultValue={query}
          onChange={handleSearch}
          style={{
            width: '100%', padding: '0.7rem 1rem 0.7rem 2.5rem',
            borderRadius: '10px', border: '1px solid #e5e7eb',
            fontSize: '0.95rem', boxSizing: 'border-box', outline: 'none',
            background: 'white',
          }}
        />
        {isPending && (
          <span style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', fontSize: '0.8rem', color: '#9ca3af' }}>
            mencari...
          </span>
        )}
      </div>

      {/* Daftar Imam */}
      {optimisticImams.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '3rem', color: '#9ca3af',
          background: 'white', borderRadius: '12px', border: '1px solid #f3f4f6',
        }}>
          {query ? `Tidak ada imam dengan nama "${query}"` : 'Belum ada imam terdaftar.'}
        </div>
      ) : (
        optimisticImams.map((imam) => {
          const badge = badgeColor[imam.ketersediaan] || { bg: '#f3f4f6', color: '#374151', label: imam.ketersediaan }
          return (
            <div key={imam.id} style={{
              background: 'white', borderRadius: '12px', padding: '1.25rem',
              marginBottom: '0.75rem', border: '1px solid #f3f4f6',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              transition: 'opacity 0.2s',
            }}>
              <div>
                <div style={{ fontWeight: '600', color: '#111', marginBottom: '4px' }}>
                  {imam.nama}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>
                  📱 {imam.no_whatsapp} · 🕌 {imam.nama_masjid}
                </div>
                <span style={{
                  display: 'inline-block', marginTop: '6px',
                  padding: '2px 10px', borderRadius: '999px', fontSize: '0.75rem',
                  background: badge.bg, color: badge.color, fontWeight: '500',
                }}>
                  {badge.label}
                </span>
              </div>

              <button
                onClick={() => handleDelete(imam.id)}
                style={{
                  padding: '0.4rem 0.9rem', borderRadius: '8px',
                  border: '1px solid #fca5a5', background: '#fff5f5',
                  color: '#dc2626', cursor: 'pointer', fontSize: '0.85rem',
                  fontWeight: '500',
                }}
              >
                Hapus
              </button>
            </div>
          )
        })
      )}

      {query && (
        <p style={{ fontSize: '0.8rem', color: '#9ca3af', textAlign: 'center', marginTop: '0.5rem' }}>
          Menampilkan hasil untuk: <strong>"{query}"</strong>
        </p>
      )}
    </div>
  )
}
