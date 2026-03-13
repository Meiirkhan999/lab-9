import './App.css'
import { Dashboard } from './components/Dashboard'
import { ParentComponent } from './components/ButtonDemo'
import { RefDemo } from './components/RefDemo'

function App() {
  return (
    <div className="app">
      <header>
        <h1>Lab 09.1 – Performance Optimization Demo</h1>
        <p>
          Demonstration of <code>React.memo</code>, <code>useMemo</code>, and{' '}
          <code>useCallback</code>. Open the console to see re-renders.
        </p>
      </header>

      <main>
        <section>
          <h2>Dashboard (memo + useMemo)</h2>
          <Dashboard />
        </section>

        <section>
          <h2>Button Callbacks (useCallback)</h2>
          <ParentComponent />
        </section>

        <section>
          <h2>Mutable refs (useRef)</h2>
          <RefDemo />
        </section>
      </main>
    </div>
  )
}

export default App
