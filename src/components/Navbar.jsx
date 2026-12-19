import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-neutral-900 text-gray-300 md:flex md:h-14 md:items-center md:gap-8 md:px-6">

      <Link
        to="/"
        className="ml-4 flex shrink-0 items-center gap-2 text-xl font-bold text-white md:ml-2"
      >
        <img src="logo.png" alt="NewsPanda" className="h-10 w-10" />
      <div className='text-white font-bold'>News-Panda</div>
      </Link>

      <ul className="flex h-10 items-center gap-5 overflow-x-auto whitespace-nowrap px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-auto md:h-full md:px-0">
        <li><Link className="hover:text-white" to="/">Home</Link></li>
        <li><Link className="hover:text-white" to="/business">Business</Link></li>
        <li><Link className="hover:text-white" to="/entertainment">Entertainment</Link></li>
        <li><Link className="hover:text-white" to="/">General</Link></li>
        <li><Link className="hover:text-white" to="/science">Science</Link></li>
        <li><Link className="hover:text-white" to="/health">Health</Link></li>
        <li><Link className="hover:text-white" to="/sport">Sport</Link></li>
        <li><Link className="hover:text-white" to="/technology">Technology</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar