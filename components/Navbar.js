import Link from 'next/link'
export default function Navbar(){
  return (
    <header className="bg-white shadow-sm">
      <div className="container flex items-center justify-between py-4">
        <Link href="/">
          <a className="flex items-center gap-3">
            <img src="/logo.svg" alt="Team logo" width={120} height={40} />
          </a>
        </Link>
        <nav className="flex gap-4 items-center">
          <Link href="/team"><a className="hover:text-primary">Team</a></Link>
          <Link href="/races"><a className="hover:text-primary">Races</a></Link>
          <Link href="/gallery"><a className="hover:text-primary">Gallery</a></Link>
          <Link href="/contact"><a className="btn">Contact</a></Link>
        </nav>
      </div>
    </header>
  )
}
