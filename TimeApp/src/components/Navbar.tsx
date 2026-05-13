import { Link } from "react-router-dom"

function Navbar() {

  return (

    <header
      className="
      w-full
      bg-zinc-900
      text-white
      px-6
      py-4
      shadow-lg
      "
    >

      <nav
        className="
        flex
        gap-6
        text-lg
        font-semibold
        "
      >

        <Link
          to="/"
          className="
          hover:text-blue-400
          transition
          "
        >
          Clock
        </Link>

        <Link
          to="/stopwatch"
          className="
          hover:text-blue-400
          transition
          "
        >
          Stopwatch
        </Link>
        <Link
          to="/calendar"
          className="
          hover:text-blue-400
          transition
          "
        >
          Calendar
        </Link>

      </nav>

    </header>
  )
}

export default Navbar