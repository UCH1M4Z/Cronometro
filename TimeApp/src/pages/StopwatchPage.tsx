import {
  useEffect,
  useState
} from "react"

function StopwatchPage() {

  const [time, setTime] =
    useState<number>(0)

  const [running, setRunning] =
    useState<boolean>(false)

  useEffect(() => {

    const savedTime =
      localStorage.getItem(
        "stopwatch-time"
      )

    if (savedTime) {
      setTime(Number(savedTime))
    }

  }, [])

  useEffect(() => {

    localStorage.setItem(
      "stopwatch-time",
      time.toString()
    )

  }, [time])

  useEffect(() => {

    let interval: number

    if (running) {

      interval = setInterval(() => {

        setTime(prev => prev + 1)

      }, 1000)

    }

    return () => clearInterval(interval)

  }, [running])

  const hours =
    Math.floor(time / 3600)

  const minutes =
    Math.floor((time % 3600) / 60)

  const seconds =
    time % 60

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
          onClick={() =>
            setRunning(true)
          }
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
          onClick={() =>
            setRunning(false)
          }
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
          onClick={() => {

            setRunning(false)
            setTime(0)

          }}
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