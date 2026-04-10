export default function CoachingPanel() {
  const feedbackMessages = [
    {
      title: 'Improve explanation of Drug X',
      description: 'Provide more detailed mechanism of action information',
      priority: 'High',
      priorityColor: 'bg-red-100 text-red-800',
    },
    {
      title: 'Address safety concern Y',
      description: 'Mention contraindications more explicitly in discussions',
      priority: 'High',
      priorityColor: 'bg-red-100 text-red-800',
    },
    {
      title: 'Enhance patient education',
      description: 'Include more practical examples in coaching sessions',
      priority: 'Medium',
      priorityColor: 'bg-yellow-100 text-yellow-800',
    },
    {
      title: 'Optimize conversation flow',
      description: 'Improve transitions between topics for better engagement',
      priority: 'Low',
      priorityColor: 'bg-green-100 text-green-800',
    },
  ]

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        🎯 Coaching Feedback
      </h2>
      <div className="space-y-3">
        {feedbackMessages.map((feedback, index) => (
          <div
            key={index}
            className="p-4 border-l-4 border-blue-500 bg-blue-50 rounded-r-lg hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-gray-900">{feedback.title}</h3>
              <span className={`text-xs px-3 py-1 rounded-full font-medium ${feedback.priorityColor}`}>
                {feedback.priority}
              </span>
            </div>
            <p className="text-gray-600 text-sm">{feedback.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
