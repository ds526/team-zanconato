import RaceCard from '../../components/RaceCard'
import races from '../../data/races.json'

export default function RacesPage(){
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Races & Results</h1>
      <div className="grid gap-4">
        {races.map(r => <RaceCard key={r.id} race={r} />)}
      </div>
    </div>
  )
}
