import { useState, useCallback, memo } from 'react'

interface ButtonProps {
  onClick: () => void
  label: string
}

// Memoized button – useful when callbacks are stable
export const Button = memo(function Button({ onClick, label }: ButtonProps) {
  console.log(`Button "${label}" render`)
  return <button onClick={onClick}>{label}</button>
})

export function ParentComponent() {
  const [count, setCount] = useState(0)

  // With useCallback - stable reference
  const handleClick = useCallback(() => {
    console.log('button clicked')
  }, []) // Empty deps = never changes

  const handleIncrement = useCallback(() => {
    setCount((c) => c + 1)
  }, [])

  console.log('ParentComponent render')

  return (
    <div>
      <p>
        Count: <code>{count}</code>
      </p>
      <div className="buttons-row">
        <Button onClick={handleClick} label="Click me" />
        <Button onClick={handleIncrement} label="Increment" />
      </div>
    </div>
  )
}

