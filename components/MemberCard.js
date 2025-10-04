export default function MemberCard({ member }){
  return (
    <div className="border rounded-lg p-4 flex gap-4 items-center">
      <img src={member.image} alt={member.name} className="w-20 h-20 rounded-md object-cover" />
      <div>
        <h3 className="font-semibold">{member.name}</h3>
        <div className="text-sm text-slate-600">{member.role}</div>
        <p className="mt-2 text-sm">{member.bio}</p>
        <a className="text-xs mt-2 inline-block" href={member.strava} target="_blank" rel="noreferrer">Strava</a>
      </div>
    </div>
  )
}
