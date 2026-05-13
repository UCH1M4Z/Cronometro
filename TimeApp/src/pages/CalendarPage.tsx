import {
  useEffect,
  useState
} from "react"

type EventType = {
  id: number
  title: string
  date: string
}

function CalendarPage() {

  const [events, setEvents] =
    useState<EventType[]>([])

  const [title, setTitle] =
    useState<string>("")

  const [date, setDate] =
    useState<string>("")

  useEffect(() => {

    const savedEvents =
      localStorage.getItem(
        "calendar-events"
      )

    if (savedEvents) {

      setEvents(
        JSON.parse(savedEvents)
      )
    }

  }, [])

  useEffect(() => {

    localStorage.setItem(
      "calendar-events",
      JSON.stringify(events)
    )

  }, [events])

  const addEvent = () => {

    if (!title || !date) return

    const newEvent: EventType = {

      id: Date.now(),

      title,

      date
    }

    setEvents(prev => [
      ...prev,
      newEvent
    ])

    setTitle("")
    setDate("")
  }

  const deleteEvent = (
    id: number
  ) => {

    setEvents(
      events.filter(
        event => event.id !== id
      )
    )
  }

  return (

    <div
      className="
      min-h-screen
      p-8
      text-white
      "
    >

      <h1
        className="
        text-5xl
        font-bold
        mb-8
        "
      >
        Calendar
      </h1>

      <div
        className="
        bg-zinc-900
        p-6
        rounded-3xl
        mb-8
        flex
        flex-col
        gap-4
        max-w-xl
        "
      >

        <input
          type="text"
          placeholder="Event title"
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="
          bg-zinc-800
          p-4
          rounded-xl
          outline-none
          "
        />

        <input
          type="date"
          value={date}
          onChange={(e) =>
            setDate(e.target.value)
          }
          className="
          bg-zinc-800
          p-4
          rounded-xl
          outline-none
          "
        />

        <button
          onClick={addEvent}
          className="
          bg-blue-500
          hover:bg-blue-600
          p-4
          rounded-xl
          font-semibold
          transition
          "
        >
          Add Event
        </button>

      </div>

      <div
        className="
        flex
        flex-col
        gap-4
        "
      >

        {
          events.map(event => (

            <div
              key={event.id}
              className="
              bg-zinc-900
              p-5
              rounded-2xl
              flex
              justify-between
              items-center
              "
            >

              <div>

                <h2
                  className="
                  text-2xl
                  font-semibold
                  "
                >
                  {event.title}
                </h2>

                <p
                  className="
                  opacity-70
                  "
                >
                  {event.date}
                </p>

              </div>

              <button
                onClick={() =>
                  deleteEvent(event.id)
                }
                className="
                bg-red-500
                hover:bg-red-600
                px-4
                py-2
                rounded-xl
                transition
                "
              >
                Delete
              </button>

            </div>
          ))
        }

      </div>

    </div>
  )
}

export default CalendarPage