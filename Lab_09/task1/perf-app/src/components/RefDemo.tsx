import { useRef, useState } from 'react'

export function RefDemo() {
  const clicksRef = useRef(0)
  const [renders, setRenders] = useState(0)

  console.log('RefDemo render')

  return (
    <div className="card">
      <h3>useRef demo</h3>
      <p>
        Ref value changes without re-render. Renders counter updates state to force a render.
      </p>
      <div className="buttons-row">
        <button
          onClick={() => {
            clicksRef.current += 1
            console.log('ref clicks =', clicksRef.current)
          }}
        >
          Increment ref (no render)
        </button>
        <button onClick={() => setRenders((r) => r + 1)}>Force render</button>
      </div>
      <p>
        Renders: <code>{renders}</code> • Current ref: <code>{clicksRef.current}</code>
      </p>
    </div>
  )
}

