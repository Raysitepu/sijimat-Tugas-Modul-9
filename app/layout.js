import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata = {
  title: 'SiJimat – Sistem Jadwal Imam Tarawih',
  description: 'Kelola jadwal imam tarawih masjid Anda dengan mudah dan otomatis.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}