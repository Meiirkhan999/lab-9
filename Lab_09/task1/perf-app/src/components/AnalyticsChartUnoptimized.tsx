interface AnalyticsChartProps {
  items: string[]
}

// Same expensive calculation but WITHOUT useMemo
function calculateAnalytics(items: string[]): number {
  console.log('Calculating analytics (UNOPTIMIZED)...')
  // inline to keep this example self-contained
  let result = 0
  for (let i = 0; i < 1_000_000; i++) result += Math.sqrt(i)
  return result + items.length
}

export function AnalyticsChartUnoptimized({ items }: AnalyticsChartProps) {
  console.time('analytics (unoptimized)')
  const analytics = calculateAnalytics(items)
  console.timeEnd('analytics (unoptimized)')

  console.log('AnalyticsChartUnoptimized render')

  return (
    <div className="chart card">
      <h3>Analytics (unoptimized)</h3>
      <p>Calculated value: {analytics.toFixed(2)}</p>
      <p>Items: {items.length}</p>
      <p>
        Open console: calculation runs on every parent render (even if <code>items</code>{' '}
        didn’t change).
      </p>
    </div>
  )
}

