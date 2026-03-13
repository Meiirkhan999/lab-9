import { useMemo, useState } from 'react'
import { generateItems } from '../utils/generateItems'

interface RegularListProps {
  itemCount?: number
}

// Regular map - renders ALL items
export function RegularList({ itemCount = 10000 }: RegularListProps) {
  const [filter, setFilter] = useState('')
  const items = useMemo(() => generateItems(itemCount), [itemCount])
  const filteredItems = useMemo(() => {
    if (!filter) return items
    const lower = filter.toLowerCase()
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(lower) ||
        item.category.toLowerCase().includes(lower),
    )
  }, [items, filter])

  return (
    <div className="virtual-list-container">
      <input
        type="text"
        placeholder="Filter items..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="filter-input"
      />
      <div className="list-info">
        Showing {filteredItems.length} of {items.length} items
      </div>
      <div className="regular-list">
        {filteredItems.map((item) => (
          <div key={item.id} className="list-item">
            <h4>{item.title}</h4>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

