import {
  useEffect,
  useState
} from "react"

function StopwatchPage() {

  const [running, setRunning] =
    useState<boolean>(false)

  const [startTime, setStartTime] =
    useState<number | null>(null)

  const [elapsed, setElapsed] =
    useState<number>(0)

  useEffect(() => {

    const savedRunning =
      localStorage.getItem(
        "sw-running"
      )

    const savedStartTime =
      localStorage.getItem(
        "sw-start-time"
      )

    const savedElapsed =
      localStorage.getItem(
        "sw-elapsed"
      )

    if (savedElapsed) {
      setElapsed(Number(savedElapsed))
    }

    if (
      savedRunning === "true" &&
      savedStartTime
    ) {

      setRunning(true)

      setStartTime(
        Number(savedStartTime)
      )
    }

  }, [])

  useEffect(() => {

    localStorage.setItem(
      "sw-running",
      running.toString()
    )

    localStorage.setItem(
      "sw-elapsed",
      elapsed.toString()
    )

    if (startTime !== null) {

      localStorage.setItem(
        "sw-start-time",
        startTime.toString()
      )
    }

  }, [
    running,
    elapsed,
    startTime
  ])

  useEffect(() => {

    let interval: number

    if (
      running &&
      startTime !== null
    ) {

      interval = setInterval(() => {

        const now = Date.now()

        const difference =
          Math.floor(
            (now - startTime) / 1000
          )

        setElapsed(difference)

      }, 1000)
    }

    return () =>
      clearInterval(interval)

  }, [
    running,
    startTime
  ])

  const handleStart = () => {

    if (!running) {

      const now = Date.now()

      setStartTime(
        now - elapsed * 1000
      )

      setRunning(true)
    }
  }

  const handlePause = () => {
    setRunning(false)
  }

  const handleReset = () => {

    setRunning(false)

    setElapsed(0)

    setStartTime(null)

    localStorage.removeItem(
      "sw-running"
    )

    localStorage.removeItem(
      "sw-start-time"
    )

    localStorage.removeItem(
      "sw-elapsed"
    )
  }

  const hours =
    Math.floor(elapsed / 3600)

  const minutes =
    Math.floor(
      (elapsed % 3600) / 60
    )

  const seconds =
    elapsed % 60

  const formattedTime =
    `${String(hours).padStart(2, "0")}:` +
    `${String(minutes).padStart(2, "0")}:` +
    `${String(seconds).padStart(2, "0")}`

  return (

    <div
      className="
      min-h-[90vh]
      flex
      flex-col
      items-center
      justify-center
      "
    >

      <h1
        className="
        text-7xl
        font-bold
        mb-8
        tracking-widest
        "
      >
        {formattedTime}
      </h1>

      <div
        className="
        flex
        gap-4
        "
      >

        <button
          onClick={handleStart}
          className="
          bg-green-500
          hover:bg-green-600
          px-6
          py-3
          rounded-2xl
          font-semibold
          transition
          "
        >
          Start
        </button>

        <button
          onClick={handlePause}
          className="
          bg-yellow-500
          hover:bg-yellow-600
          px-6
          py-3
          rounded-2xl
          font-semibold
          transition
          "
        >
          Pause
        </button>

        <button
          onClick={handleReset}
          className="
          bg-red-500
          hover:bg-red-600
          px-6
          py-3
          rounded-2xl
          font-semibold
          transition
          "
        >
          Reset
        </button>

      </div>

    </div>
  )
}

export default StopwatchPage