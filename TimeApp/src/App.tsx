import {
  Routes,
  Route
} from "react-router-dom"

import Navbar from "./components/Navbar"

import ClockPage from "./pages/ClockPage"
import StopwatchPage from "./pages/StopwatchPage"
import CalendarPage from "./pages/CalendarPage"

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
        <Route
          path="/calendar"
          element={<CalendarPage />}
        />
      </Routes>

    </div>
  )
}

export default App