function ProjectCard(props) {
  return (
    <div className="bg-white rounded-lg shadow p-4">
      <img src={props.image} className="rounded w-full" />
      <h3 className="text-xl font-bold mt-3">{props.title}</h3>
      <p className="text-sm text-gray-400">{props.date}</p>
      <p className="text-gray-600">{props.description}</p>
      <div className="flex gap-4 mt-2">
        <a href={props.link} className="text-blue-600 font-semibold">View project</a>
        <a href={props.repo} className="text-gray-600 font-semibold">Source code</a>
      </div>
    </div>
  )
}

export default ProjectCard
