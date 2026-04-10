export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold">⚕️</div>
          <h1 className="text-2xl font-bold">CoachIQ</h1>
        </div>
        <p className="text-sm opacity-90">AI-powered Medical Affairs Assistant</p>
      </div>
    </nav>
  )
}
