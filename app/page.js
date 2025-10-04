import Link from 'next/link'
import team from '../data/team.json'
import races from '../data/races.json'
import MemberCard from '../components/MemberCard'

export default function Home(){
  const featured = team.slice(0,2)
  const recent = races.slice(0,2)
  return (
    <div>
      <section className="py-12">
        <div className="container grid gap-8">
          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-4xl font-bold">TeamCyclo</h1>
              <p className="mt-2 text-slate-600">Racing together — community, training, races.</p>
              <div className="mt-4 flex gap-3">
                <Link href="/team"><a className="px-4 py-2 rounded bg-primary text-white">Meet the team</a></Link>
                <Link href="/races"><a className="px-4 py-2 rounded border">Races</a></Link>
              </div>
            </div>
            <img src="/placeholder.jpg" alt="Hero" className="w-72 rounded shadow" />
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Featured Riders</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {featured.map(m => <MemberCard key={m.id} member={m} />)}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold">Recent Races</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {recent.map(r => <div key={r.id}><strong>{r.title}</strong><div className="text-sm text-slate-600">{r.date}</div></div>)}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
