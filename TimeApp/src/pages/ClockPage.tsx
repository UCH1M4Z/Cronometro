import { useEffect, useState } from "react"

function ClockPage() {

  const [time, setTime] = useState<string>("")
  const [date, setDate] = useState<string>("")
  const [darkMode, setDarkMode] =
    useState<boolean>(true)

  useEffect(() => {

    const updateClock = () => {

      const now = new Date()

      const currentTime =
        now.toLocaleTimeString(
          [],
          {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          }
        )

      const currentDate =
        now.toLocaleDateString(
          [],
          {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          }
        )

      setTime(currentTime)
      setDate(currentDate)
      setDarkMode(JSON.parse(
        localStorage.getItem("darkMode") || "true"
      ))
    }

    updateClock()

    const interval = setInterval(
      updateClock,
      1000
    )

    return () => clearInterval(interval)

  }, [])

  const timezone =
    Intl.DateTimeFormat().resolvedOptions().timeZone

  return (
    <div
      className={
        `
        min-h-screen
        flex
        items-center
        justify-center
        transition-colors
        duration-500

        ${
          darkMode
            ? "bg-zinc-900 text-white"
            : "bg-gray-100 text-black"
        }
        `
      }
    >

      <div
        className="
        w-[90%]
        max-w-xl
        rounded-3xl
        p-5
        shadow-2xl
        backdrop-blur-lg
        border
        border-white/10
        text-center
        "
      >

         <button
          onClick={() =>{
            setDarkMode(!darkMode)
            localStorage.setItem("darkMode", JSON.stringify(!darkMode))
          }
          } 
          className="
          mb-8
          px-4
          py-2
          rounded-xl
          bg-blue-500
          hover:bg-blue-600
          transition
          "
        >
          {
            darkMode
              ? "Light Mode"
              : "Dark Mode"
          }
        </button>

        <h2
          className="
          text-xl
          opacity-70
          mb-2
          capitalize
          "
        >
          {date}
        </h2>

        <h1
          className="
          text-6xl
          md:text-7xl
          font-bold
          tracking-wider
          mb-4
          "
        >
          {time}
        </h1>

        <p
          className="
          opacity-60
          text-lg
          "
        >
          {timezone}
        </p>

      </div>

    </div>
  )
}

export default ClockPage