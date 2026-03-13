import './App.css'
import { VirtualList } from './components/VirtualList'
import { RegularList } from './components/RegularList'

function App() {
  return (
    <div className="app">
      <header>
        <h1>Lab 09.2 – Virtualization Demo</h1>
        <p>
          Comparing a regular list with a virtualized list of 10,000 items using{' '}
          <code>react-window</code>.
        </p>
      </header>

      <main>
        <section>
          <h2>Virtualized List</h2>
          <VirtualList itemCount={10000} height={400} />
        </section>

        <section>
          <h2>Regular List (non-virtualized)</h2>
          <p>Be careful: this renders all items and can be slow.</p>
          <RegularList itemCount={2000} />
        </section>
      </main>
    </div>
  )
}

export default App
