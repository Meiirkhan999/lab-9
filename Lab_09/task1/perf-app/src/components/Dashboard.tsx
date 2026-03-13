import { useState } from 'react'
import { UserCard } from './UserCard'
import { AnalyticsChart } from './AnalyticsChart'
import { ActivityFeed } from './ActivityFeed'
import { UserCardUnoptimized } from './UserCardUnoptimized'
import { AnalyticsChartUnoptimized } from './AnalyticsChartUnoptimized'

interface User {
  id: number
  name: string
  email: string
}

export function Dashboard() {
  const [count, setCount] = useState(0)
  const [optimized, setOptimized] = useState(true)
  const [user] = useState<User>({
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
  })
  const [items] = useState(['item1', 'item2', 'item3'])

  console.log('Dashboard render')

  return (
    <div>
      <h3>
        Dashboard counter: <code>{count}</code>
      </h3>
      <div className="buttons-row">
        <button onClick={() => setCount((c) => c + 1)}>Increment</button>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <input
            type="checkbox"
            checked={optimized}
            onChange={(e) => setOptimized(e.target.checked)}
          />
          Optimized mode
        </label>
      </div>

      {optimized ? <UserCard user={user} /> : <UserCardUnoptimized user={user} />}
      {optimized ? (
        <AnalyticsChart items={items} />
      ) : (
        <AnalyticsChartUnoptimized items={items} />
      )}
      <ActivityFeed />
    </div>
  )
}

