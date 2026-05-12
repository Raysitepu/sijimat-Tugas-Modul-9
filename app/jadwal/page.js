'use client'

import Link from 'next/link'

// Data langsung ditaruh di sini agar tidak ada error "Module Not Found"
const jadwal30Malam = [
  { id: 'abad-badrussalam', malam: 1, imam: 'Ust. Abad Badrussalam', rakaat: 11, waktu: '19.30 WIB' },
  { id: 'zaenal-abidin', malam: 2, imam: 'Ust. Zaenal Abidin', rakaat: 11, waktu: '19.30 WIB' },
  { id: 'abdullah-fauzi', malam: 3, imam: 'Ust. Abdullah Fauzi', rakaat: 11, waktu: '19.30 WIB' },
  { id: 'iwan', malam: 4, imam: 'Ust. Iwan', rakaat: 11, waktu: '19.30 WIB' },
];

// Generate otomatis sampai 30 malam untuk demo
const fullJadwal = Array.from({ length: 30 }, (_, i) => ({
  ...jadwal30Malam[i % 4],
  malam: i + 1
}));

export default function JadwalPage() {
  return (
    <main style={{ padding: '4rem 0', background: '#f8fafc', minHeight: '100vh' }}>
      <div className="container">
        <Link href="/" style={{ color: 'var(--accent-teal)', textDecoration: 'none', fontWeight: 600 }}>
          ← Kembali ke Beranda
        </Link>

        <h1 style={{ marginTop: '2rem', marginBottom: '2rem' }}>Jadwal Lengkap 30 Malam</h1>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {fullJadwal.map((j) => (
            <Link key={j.malam} href={`/imam/${j.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ background: '#fff', padding: '1.2rem', borderRadius: '16px', border: '1px solid #e2e8f0', cursor: 'pointer' }}>
                <div style={{ color: 'var(--accent-teal)', fontWeight: 800 }}>Malam {j.malam}</div>
                <div style={{ fontWeight: 700, margin: '5px 0' }}>{j.imam}</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{j.waktu} · {j.rakaat} Rakaat</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}