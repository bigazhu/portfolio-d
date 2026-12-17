import ProjectCard from '../components/ProjectCard'
import project from '../data/project'

function Work() {
  return (
    <div className="p-8">
      <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-300 mb-6">My Work</h2>
      <div className="grid grid-cols-2 gap-6">
        {project.map(project => (
          <ProjectCard
            key={project.title}
            title={project.title}
            date={project.date}
            description={project.description}
            image={project.image}
            link={project.link}
            repo={project.repo}
          />
        ))}
      </div>
    </div>
  )
}
export default Work
