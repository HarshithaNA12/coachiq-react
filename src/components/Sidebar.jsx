export default function Sidebar({ activeMenu, setActiveMenu }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'insights', label: 'Insights', icon: '💡' },
    { id: 'coaching', label: 'Coaching', icon: '🎯' },
    { id: 'compliance', label: 'Compliance', icon: '✅' },
    { id: 'chatbot', label: 'Chatbot', icon: '💬' },
  ]

  return (
    <aside className="w-64 bg-gray-900 text-white h-screen shadow-xl">
      <div className="p-6">
        <h2 className="text-lg font-bold mb-8">Menu</h2>
        <nav className="space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center gap-3 ${
                activeMenu === item.id
                  ? 'bg-blue-600 font-semibold'
                  : 'hover:bg-gray-800'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  )
}
