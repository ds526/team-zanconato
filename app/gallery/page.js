import gallery from '../../data/gallery.json'

export default function GalleryPage(){
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Gallery</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {gallery.map(g => (
          <div key={g.id} className="rounded overflow-hidden">
            <img src={g.image} alt={g.title} className="w-full h-40 object-cover" />
            <div className="p-2 text-sm">{g.title}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
