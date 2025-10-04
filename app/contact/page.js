export default function ContactPage(){
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Contact</h1>
      <form className="max-w-xl grid gap-4">
        <label className="flex flex-col">
          <span className="text-sm font-medium">Name</span>
          <input className="border rounded p-2" />
        </label>
        <label className="flex flex-col">
          <span className="text-sm font-medium">Email</span>
          <input className="border rounded p-2" />
        </label>
        <label className="flex flex-col">
          <span className="text-sm font-medium">Message</span>
          <textarea className="border rounded p-2" rows={5} />
        </label>
        <button type="submit" className="px-4 py-2 rounded bg-primary text-white">Send</button>
      </form>
    </div>
  )
}
