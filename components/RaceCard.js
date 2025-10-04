export default function RaceCard({ race }){
  return (
    <div className="border rounded-lg p-4">
      <h4 className="font-semibold">{race.title}</h4>
      <div className="text-sm text-slate-600">{race.date} • {race.location}</div>
      <p className="mt-2">{race.details}</p>
      {race.result && <div className="mt-3 text-sm font-medium">Result: {race.result}</div>}
    </div>
  )
}
