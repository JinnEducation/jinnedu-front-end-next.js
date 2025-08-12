import {ChevronLeftIcon, ChevronRightIcon} from "@heroicons/react/24/outline"
import Calendar from "@fullcalendar/react"
import timeGridPlugin from "@fullcalendar/timegrid"
import {
  Dispatch,
  Fragment,
  SetStateAction,
  memo,
  useCallback,
  useContext,
  useEffect,
  useState,
  useRef
} from "react"
import {createDate} from "../../plugins"
import client from "../../plugins/client"
// eslint-disable-next-line import/no-cycle
import {Currency} from "../../stores/currency"
// eslint-disable-next-line import/no-cycle
import {Language} from "../../stores/language"
import Spinner from "../spinner"
import {Auth} from "../../stores/auth"

export interface IWeekSchedule {
  date: Date | string
  day: string
}

export interface ISchedule<T> {
  [key: string]: T
}

interface IScheduleProps {
  isScroll: boolean
  active: boolean
  label: string | number
  tutor: {id: number; dates: ISchedule<string[]> | null} | null
  week: number
  setWeek: Dispatch<SetStateAction<number>>
  orderSchedule: ISchedule<string>
  setOrderSchedule: Dispatch<SetStateAction<ISchedule<string>>>
}

const Schedule = memo(
  ({
    isScroll,
    active,
    label,
    week,
    setWeek,
    tutor,
    orderSchedule,
    setOrderSchedule
  }: IScheduleProps) => {
    const {direction, t} = useContext(Language)
    const {currency} = useContext(Currency)
    const [weekSchedule, setWeekSchedule] = useState<IWeekSchedule[]>([])
    const [tutorSchedule, setTutorSchedule] = useState<ISchedule<string[]>>({})
    const [isLoading, setIsLoading] = useState<boolean>(false)
    const {ready, token} = useContext(Auth)
    const calendarRef = useRef(null)

    // Function to handle clicking on previous week button
    const handlePrevWeek = () => {
      if (calendarRef.current) {
        setWeek((week) => week - 1) // Update week state
        calendarRef.current.getApi().prev() // Navigate to previous week
      }
    }

    // Function to handle clicking on next week button
    const handleNextWeek = () => {
      if (calendarRef.current) {
        setWeek((week) => week + 1) // Update week state
        calendarRef.current.getApi().next() // Navigate to next week
      }
    }

    const getWeekSchedule = useCallback(
      (tutorIndex: {id: number; dates: ISchedule<string[]> | null} | null, weekIndex: number) => {
        const days = [
          t("days.sunday") || "",
          t("days.monday") || "",
          t("days.tuesday") || "",
          t("days.wednesday") || "",
          t("days.thursday") || "",
          t("days.friday") || "",
          t("days.saturday") || ""
        ]

        let today = new Date()
        // SIMPLE FIX FOR FIXED DAYS
        today = new Date(today.setDate(today.getDate() - today.getDay() + weekIndex * 7 - 1))

        const schedule = []
        for (let index = 0; index <= 6; index += 1) {
          schedule.push({
            date: new Date(today.setDate(today.getDate() + 1)),
            day: days[today.getDay()]
          })
        }

        setWeekSchedule(schedule)
        if (tutorIndex) {
          if (tutorIndex.dates) {
            setTutorSchedule(tutorIndex.dates as ISchedule<string[]>)
            return
          }

          setIsLoading(true)
          if (ready) {
            if (token) {
              client(
                [
                  `/front/orders/tutor-dates/${tutorIndex.id}`,
                  ["currency_id", currency?.id].join("=")
                ].join("?"),
                {
                  method: "POST",
                  body: JSON.stringify({
                    from_date: createDate(schedule[0].date.toString()).split(" ")[0],
                    to_date: createDate(schedule[schedule.length - 1].date.toString()).split(" ")[0]
                  })
                }
              )
                ?.then((response) => setTutorSchedule(response.result))
                .finally(() => setIsLoading(false))
            }
          }
        }
      },
      [t, currency, ready, token]
    )

    useEffect(() => {
      getWeekSchedule(tutor, week)
      if (calendarRef.current) {
        const calendarApi = calendarRef.current.getApi()
        if (calendarApi) {
        }
      }
    }, [tutor, week, getWeekSchedule])

    // Function to convert schedule data to events for FullCalendar
    const generateEvents = () => {
      const events: Calendar.EventInput[] = []
      weekSchedule.forEach(({date, day}) => {
        const dateString = createDate(date.toString()).split(" ")[0]
        const tutorTimes = tutorSchedule[dateString.toLowerCase()]
        if (tutorTimes) {
          tutorTimes.forEach((time) => {
            // Convert time to proper ISO 8601 format
            const isoTime = time
              .split(":")
              .map((part) => part.padStart(2, "0"))
              .join(":")
            events.push({
              title: `${day}: ${time}`,
              date: `${dateString}`,
              allDay: false
            })
          })
        }
      })
      return events
    }

    return (
      <Fragment>
        <div className={[active ? "my-flex flex-wrap !justify-between gap-5" : "hidden"].join(" ")}>
          <button
            type="button"
            disabled={week === 0}
            className={[
              "button p-3",
              direction === "rtl" ? "rotate-180" : "rotate-0",
              week === 0
                ? "button-disabled"
                : "button-white hover:button-primary text-gray-900 hover:text-white"
            ].join(" ")}
            onClick={handlePrevWeek}>
            <ChevronLeftIcon className="h-4 w-4 stroke-current" />
          </button>
          <div className="my-flex label-lg !w-max gap-2 font-semi-bold text-gray-900">
            <span>
              {createDate(weekSchedule[0]?.date.toString())
                .split(" ")[0]
                .split("-")
                .slice(-2)
                .join("-")}
            </span>
            <span className="text-blue-700">/</span>
            <span>
              {createDate(weekSchedule[weekSchedule.length - 1]?.date.toString())
                .split(" ")[0]
                .split("-")
                .slice(-2)
                .join("-")}
            </span>
          </div>
          <button
            type="button"
            className={[
              "button button-white hover:button-primary p-3 text-gray-900 hover:text-white",
              direction === "rtl" ? "rotate-180" : "rotate-0"
            ].join(" ")}
            onClick={handleNextWeek}>
            <ChevronRightIcon className="h-4 w-4 stroke-current" />
          </button>
        </div>
        <ul
          className={[
            active ? "my-flex hide-scrollbar !items-start !justify-between gap-3" : "hidden",
            isScroll ? "overflow-scroll" : "overflow-hidden"
          ].join(" ")}>
          {!isLoading ? (
            <div style={{width: "100%"}}>
              <Calendar
                ref={calendarRef}
                plugins={[timeGridPlugin]}
                initialView="timeGridWeek"
                events={generateEvents()}
              />
            </div>
          ) : (
            <div className="mx-auto py-10">
              <Spinner />
            </div>
          )}
        </ul>
      </Fragment>
    )
  }
)

export default Schedule
