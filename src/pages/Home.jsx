import { useState } from 'react'
function Home() {
  const [count, setCount] = useState(0)
  return (
    <div className="p-8">
      <img src="images/me.jpg" className="w-40 rounded-full" />
      <h1 className="text-5xl font-bold">Andy Zhu</h1>
      <p className="text-xl">Welcome to my portfolio!</p>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
    
  )
}

export default Home
