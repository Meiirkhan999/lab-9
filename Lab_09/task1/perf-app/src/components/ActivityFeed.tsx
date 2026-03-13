export function ActivityFeed() {
  console.log('ActivityFeed render')
  return (
    <div className="activity-feed">
      <strong>Activity feed</strong>
      <ul>
        <li>Count increments should not re-render memoized children unnecessarily.</li>
        <li>Check the console logs to see which components render.</li>
      </ul>
    </div>
  )
}

