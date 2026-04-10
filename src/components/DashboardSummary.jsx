export default function DashboardSummary() {
  const cards = [
    {
      title: 'Total Interactions',
      value: '1,247',
      icon: '📝',
      color: 'bg-blue-50 border-blue-200',
    },
    {
      title: 'Sentiment Summary',
      value: 'Positive',
      icon: '😊',
      color: 'bg-green-50 border-green-200',
    },
    {
      title: 'Key Insight',
      value: 'Safety Topics',
      icon: '🔔',
      color: 'bg-yellow-50 border-yellow-200',
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`${card.color} border-l-4 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow`}
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">{card.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">{card.value}</p>
            </div>
            <span className="text-3xl">{card.icon}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
