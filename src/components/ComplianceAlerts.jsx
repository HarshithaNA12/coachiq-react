export default function ComplianceAlerts() {
  const alerts = [
    {
      message: 'Potential off-label discussion detected',
      riskLevel: 'High',
      riskColor: 'bg-red-100 text-red-800 border-red-300',
      icon: '⚠️',
    },
    {
      message: 'Incomplete adverse event documentation',
      riskLevel: 'Medium',
      riskColor: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      icon: '⚡',
    },
    {
      message: 'Patient privacy concern in interaction',
      riskLevel: 'High',
      riskColor: 'bg-red-100 text-red-800 border-red-300',
      icon: '🔒',
    },
    {
      message: 'Good compliance - all guidelines followed',
      riskLevel: 'Low',
      riskColor: 'bg-green-100 text-green-800 border-green-300',
      icon: '✅',
    },
  ]

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
      <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
        ✅ Compliance Alerts
      </h2>
      <div className="space-y-3">
        {alerts.map((alert, index) => (
          <div
            key={index}
            className={`flex items-start gap-4 p-4 rounded-lg border ${alert.riskColor}`}
          >
            <span className="text-2xl flex-shrink-0">{alert.icon}</span>
            <div className="flex-1">
              <p className="font-medium">{alert.message}</p>
            </div>
            <span className={`text-xs px-3 py-1 rounded-full font-bold whitespace-nowrap ${alert.riskColor}`}>
              {alert.riskLevel}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
