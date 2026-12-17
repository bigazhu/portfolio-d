function Resume() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-indigo-600 dark:text-indigo-300">Resume</h2>

      <div className="flex flex-wrap gap-4 mt-4">
        <a
          href="https://drive.google.com/file/d/15ssTRwvotMNWCVc09Zt4Yyf_MjHNJQ3L/view?usp=sharing"
          target="_blank"
          rel="noreferrer"
          className="bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          View my resume
        </a>
        <a
          href="https://www.linkedin.com/in/andy-z-92890b341/"
          target="_blank"
          rel="noreferrer"
          className="bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/bigazhu"
          target="_blank"
          rel="noreferrer"
          className="bg-indigo-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-indigo-700"
        >
          GitHub
        </a>
      </div>
    </div>
  )
}

export default Resume
