// app/dashboard/loading.jsx
// Skeleton UI saat dashboard sedang loading

export default function DashboardLoading() {
  return (
    <main style={{ minHeight: '100vh', background: '#f9fafb', padding: '2rem 1rem' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>

        {/* Header skeleton */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ width: '200px', height: '28px', background: '#e5e7eb', borderRadius: '8px', marginBottom: '8px', animation: 'pulse 1.5s infinite' }} />
          <div style={{ width: '120px', height: '16px', background: '#e5e7eb', borderRadius: '6px', animation: 'pulse 1.5s infinite' }} />
        </div>

        {/* Search skeleton */}
        <div style={{ width: '100%', height: '44px', background: '#e5e7eb', borderRadius: '10px', marginBottom: '1.5rem', animation: 'pulse 1.5s infinite' }} />

        {/* Card skeletons */}
        {[1, 2, 3, 4].map((i) => (
          <div key={i} style={{
            background: 'white', borderRadius: '12px', padding: '1.25rem',
            marginBottom: '0.75rem', border: '1px solid #f3f4f6',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          }}>
            <div style={{ flex: 1 }}>
              <div style={{ width: '160px', height: '18px', background: '#e5e7eb', borderRadius: '6px', marginBottom: '8px', animation: 'pulse 1.5s infinite' }} />
              <div style={{ width: '220px', height: '14px', background: '#f3f4f6', borderRadius: '6px', animation: 'pulse 1.5s infinite' }} />
            </div>
            <div style={{ width: '70px', height: '32px', background: '#fee2e2', borderRadius: '8px', animation: 'pulse 1.5s infinite' }} />
          </div>
        ))}

        <style>{`
          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}</style>
      </div>
    </main>
  )
}
