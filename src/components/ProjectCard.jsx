import { useState } from 'react'

function ProjectCard(props) {
  const [likes, setLikes] = useState(0)
  const [dislikes, setDislikes] = useState(0)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4 flex flex-col h-full">
      <img src={props.image} alt={props.title} className="rounded w-full h-56 object-cover" />
      <h3 className="text-xl font-bold mt-3">{props.title}</h3>
      <p className="text-sm text-gray-400">{props.date}</p>
      <p className="text-gray-600 dark:text-gray-300">{props.description}</p>
      <div className="flex gap-4 mt-auto pt-2">
        <a href={props.link} className="text-indigo-600 dark:text-indigo-300 font-semibold hover:underline">View project</a>
        <a href={props.repo} className="text-indigo-600 dark:text-indigo-300 font-semibold hover:underline">Source code</a>
      </div>
      <div className="flex gap-3 mt-3">
        <button
          onClick={() => setLikes(likes + 1)}
          className="bg-indigo-600 text-white font-semibold px-3 py-1 rounded-lg hover:bg-indigo-700"
        >
          👍 {likes}
        </button>
        <button
          onClick={() => setDislikes(dislikes + 1)}
          className="border-2 border-indigo-600 text-indigo-600 font-semibold px-3 py-1 rounded-lg hover:bg-indigo-600 hover:text-white"
        >
          👎 {dislikes}
        </button>
      </div>
    </div>
  )
}

export default ProjectCard
