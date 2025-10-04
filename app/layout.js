import './globals.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export const metadata = {
  title: 'TeamCyclo',
  description: 'Cycling team site — races, roster, gallery'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="mt-8 mb-16 container">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
