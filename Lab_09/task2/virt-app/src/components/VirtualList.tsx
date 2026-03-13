import { useState, useMemo, useCallback } from 'react'
import { List } from 'react-window'
import type { RowComponentProps } from 'react-window'
import { generateItems } from '../utils/generateItems'
import type { Item } from '../utils/generateItems'

interface VirtualListProps {
  itemCount: number
  height?: number
}

// Row component for react-window
const Row = ({ index, style, items }: RowComponentProps<{ items: Item[] }>) => {
  const item = items[index]
  return (
    <div style={style} className="list-item">
      <h4>{item.title}</h4>
      <p>{item.description}</p>
      <span className="category">{item.category}</span>
    </div>
  )
}

export function VirtualList({ itemCount = 10000, height = 500 }: VirtualListProps) {
  const [filter, setFilter] = useState('')

  // Generate items once
  const items = useMemo(() => generateItems(itemCount), [itemCount])

  // Filter items
  const filteredItems = useMemo(() => {
    if (!filter) return items
    const lower = filter.toLowerCase()
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(lower) ||
        item.category.toLowerCase().includes(lower),
    )
  }, [items, filter])

  const handleFilterChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setFilter(e.target.value)
    },
    [],
  )

  return (
    <div className="virtual-list-container">
      <input
        type="text"
        placeholder="Filter items..."
        value={filter}
        onChange={handleFilterChange}
        className="filter-input"
      />
      <div className="list-info">
        Showing {filteredItems.length} of {items.length} items
      </div>

      <div style={{ height }}>
        <List<{ items: Item[] }>
          defaultHeight={height}
          rowCount={filteredItems.length}
          rowHeight={80}
          rowComponent={Row}
          rowProps={{ items: filteredItems }}
          style={{ height: '100%', width: '100%' }}
        />
      </div>
    </div>
  )
}

