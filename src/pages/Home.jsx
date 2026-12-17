import { useState } from 'react'

function Home() {
  const [count, setCount] = useState(0)

  return (
    <div className="p-8 flex flex-col items-center text-center bg-linear-to-b from-indigo-200 to-white text-gray-800 dark:from-indigo-900 dark:to-gray-900 dark:text-white">
      <img src="images/me.jpg" alt="Andy Zhu" className="w-40 rounded-full" />
      <h1 className="text-5xl font-bold font-helvetica mt-4 text-indigo-600 dark:text-indigo-300">Andy Zhu</h1>
      <p className="text-xl max-w-2xl">Welcome to my portfolio! I'm a senior at Oakland Tech who enjoys computer science. In college, I plan to major in accounting, where I hope to combine tech with business.</p>
      <p className="mt-6 text-lg font-semibold">Count: {count}</p>
      <div className="flex gap-4 mt-2">
        <button
          onClick={() => setCount(count + 1)}
          className="bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Like
        </button>
        <button
          onClick={() => setCount(count - 1)}
          className="bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          Dislike
        </button>
        <button
          onClick={() => setCount(0)}
          className="border-2 border-indigo-600 font-semibold px-4 py-2 rounded-lg hover:bg-indigo-600 hover:text-white"
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default Home
