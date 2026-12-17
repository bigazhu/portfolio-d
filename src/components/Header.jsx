import { Link } from 'react-router-dom'

function Header() {
    return (
<header className="bg-indigo-600 text-white p-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold">Andy Zhu</Link>
      <nav className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/work">Work</Link>
        <Link to="/resume">Resume</Link>
      </nav>
    </header>

    )
}

export default Header