import {
  Routes,
  Route
} from "react-router-dom"

import Navbar from "./components/Navbar"

import ClockPage from "./pages/ClockPage"
import StopwatchPage from "./pages/StopwatchPage"

function App() {

  return (

    <div
      className="
      min-h-screen
      bg-zinc-950
      text-white
      "
    >

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<ClockPage />}
        />

        <Route
          path="/stopwatch"
          element={<StopwatchPage />}
        />

      </Routes>

    </div>
  )
}

export default App