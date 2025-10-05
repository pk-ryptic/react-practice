import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [count, setCount] = useState(0);
  
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [])

  return (
    <>
      <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count+1)}>Increment</button>
      </div>
    </>
  )
}

export default App
