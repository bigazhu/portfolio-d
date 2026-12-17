import { Link } from 'react-router-dom'

function Header(props) {
  return (
    <header className="bg-indigo-600 dark:bg-indigo-900 text-white p-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">Andy Zhu</Link>
      <div className="flex items-center gap-6">
        <nav className="flex gap-6">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/work">Work</Link>
          <Link to="/resume">Resume</Link>
        </nav>
        <button
          onClick={props.onToggleDark}
          className="bg-white text-indigo-600 font-semibold px-3 py-1 rounded-lg hover:bg-indigo-100"
        >
          {props.dark ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </header>
  )
}

export default Header
