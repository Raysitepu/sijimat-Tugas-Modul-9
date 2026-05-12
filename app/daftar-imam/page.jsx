import DaftarForm from '../../components/DaftarForm'

export const metadata = {
  title: 'Daftar Imam | SiJimat',
  description: 'Daftarkan diri Anda sebagai Imam Tarawih melalui SiJimat.',
}

export default function DaftarImamPage() {
  return (
    <main style={{ minHeight: '100vh', background: 'linear-gradient(to bottom, #ecfdf5, #ffffff)', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '560px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            display: 'inline-block',
            background: '#d1fae5',
            color: '#065f46',
            fontSize: '0.8rem',
            fontWeight: '600',
            padding: '0.4rem 1rem',
            borderRadius: '999px',
            marginBottom: '1rem',
          }}>
            🕌 Ramadan 1447 H
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: '700', color: '#111827', marginBottom: '0.5rem' }}>
            Pendaftaran Imam Tarawih
          </h2>
          <p style={{ color: '#6b7280', fontSize: '0.9rem', maxWidth: '380px', margin: '0 auto' }}>
            Isi formulir di bawah ini. Pengurus masjid akan menghubungi Anda
            melalui WhatsApp untuk konfirmasi jadwal.
          </p>
        </div>

        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 1px 6px rgba(0,0,0,0.08)',
          border: '1px solid #f0fdf4',
        }}>
          <DaftarForm />
        </div>

        <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#9ca3af', marginTop: '1.5rem' }}>
          Data hanya digunakan untuk keperluan penjadwalan ibadah.
        </p>
      </div>
    </main>
  )
}
