export default function InsightsPanel() {
  const insights = [
    { topic: 'Safety Concerns', trend: 'Increasing', icon: '⬆️', color: 'text-red-600' },
    { topic: 'Drug Efficacy', trend: 'Stable', icon: '➡️', color: 'text-gray-600' },
    { topic: 'Compliance Issues', trend: 'Decreasing', icon: '⬇️', color: 'text-green-600' },
    { topic: 'Patient Feedback', trend: 'Increasing', icon: '⬆️', color: 'text-blue-600' },
  ]

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        💡 Insights Panel
      </h2>
      <div className="space-y-3">
        {insights.map((insight, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center gap-3">
              <span className="text-lg">{insight.icon}</span>
              <span className="font-medium text-gray-700">{insight.topic}</span>
            </div>
            <span className={`font-semibold ${insight.color}`}>{insight.trend}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
