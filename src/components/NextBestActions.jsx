export default function NextBestActions() {
  const actions = [
    { action: 'Follow up in 3 days', icon: '⏰', completed: false },
    { action: 'Share clinical trial ABC', icon: '📋', completed: false },
    { action: 'Review compliance guidelines', icon: '📖', completed: false },
    { action: 'Schedule coaching session', icon: '📅', completed: true },
  ]

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        ⭐ Next Best Actions
      </h2>
      <div className="space-y-2">
        {actions.map((item, index) => (
          <label
            key={index}
            className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer group"
          >
            <input
              type="checkbox"
              defaultChecked={item.completed}
              className="w-5 h-5 text-blue-600 rounded cursor-pointer"
            />
            <span className="text-lg ml-3 mr-2">{item.icon}</span>
            <span
              className={`flex-1 ${
                item.completed
                  ? 'text-gray-500 line-through'
                  : 'text-gray-700 font-medium'
              }`}
            >
              {item.action}
            </span>
          </label>
        ))}
      </div>
    </div>
  )
}
