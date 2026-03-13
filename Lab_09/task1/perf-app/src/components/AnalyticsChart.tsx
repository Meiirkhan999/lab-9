import { useMemo } from 'react'
import { expensiveSqrtSum } from '../utils/perfHelpers'

interface AnalyticsChartProps {
  items: string[]
}

// Expensive calculation simulation
function calculateAnalytics(items: string[]): number {
  console.log('Calculating analytics...')
  // Simulate expensive computation
  const result = expensiveSqrtSum(1_000_000)
  return result + items.length
}

export function AnalyticsChart({ items }: AnalyticsChartProps) {
  // With useMemo - only recalculates when items changes
  console.time('analytics (useMemo)')
  const analytics = useMemo(() => calculateAnalytics(items), [items])
  console.timeEnd('analytics (useMemo)')

  console.log('AnalyticsChart render')

  return (
    <div className="chart card">
      <h3>Analytics</h3>
      <p>Calculated value: {analytics.toFixed(2)}</p>
      <p>Items: {items.length}</p>
    </div>
  )
}

