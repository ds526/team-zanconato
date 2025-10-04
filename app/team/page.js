import MemberCard from '../../components/MemberCard'
import members from '../../data/team.json'

export default function TeamPage(){
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Our Team</h1>
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
        {members.map(m => <MemberCard key={m.id} member={m} />)}
      </div>
    </div>
  )
}
