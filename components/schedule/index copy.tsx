// DONE REVIEWING: GITHUB COMMIT ♾️
import {ChevronLeftIcon, ChevronRightIcon} from "@heroicons/react/24/outline"
import {
  Dispatch,
  Fragment,
  SetStateAction,
  memo,
  useCallback,
  useContext,
  useEffect,
  useState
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
    }, [tutor, week, getWeekSchedule])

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
            onClick={() => setWeek((previous) => previous - 1)}>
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
            onClick={() => setWeek((previous) => previous + 1)}>
            <ChevronRightIcon className="h-4 w-4 stroke-current" />
          </button>
        </div>
        <ul
          className={[
            active ? "my-flex hide-scrollbar !items-start !justify-between gap-3" : "hidden",
            isScroll ? "overflow-scroll" : "overflow-hidden"
          ].join(" ")}>
          {!isLoading ? (
            weekSchedule.map(({date, day}) => (
              <li key={date.toString()} className="shrink-0">
                <h3 className="my-flex-col label mb-5 !items-center gap-1 text-gray-900">
                  <span className="text-blue-700">{day}</span>
                  <span>
                    {createDate(date.toString())
                      .split(" ")[0]
                      .split(" ")[0]
                      .split("-")
                      .slice(-2)
                      .join("-")}
                  </span>
                </h3>
                <ul className="my-flex-col !items-stretch gap-3">
                  {Object.keys(tutorSchedule).map((scheduleDate) => {
                    const dateCurrent = tutor?.dates
                      ? day.toString()
                      : createDate(date.toString()).split(" ")[0]

                    const current = createDate(date.toString()).split(" ")[0]
                    if (scheduleDate === dateCurrent.toLowerCase())
                      return (
                        <Fragment key={scheduleDate}>
                          {tutorSchedule[dateCurrent.toLowerCase()]?.map((time) => (
                            <li key={time}>
                              <button
                                type="button"
                                disabled={[
                                  ...Object.keys(orderSchedule).map((key) => orderSchedule[key])
                                ].includes(`${current} ${time}`)}
                                className={[
                                  "button w-full",
                                  orderSchedule[label] === `${current} ${time}`
                                    ? "button-primary"
                                    : [
                                        ...Object.keys(orderSchedule).map(
                                          (key) => orderSchedule[key]
                                        )
                                      ].includes(`${current} ${time}`)
                                    ? "button-disabled"
                                    : "button-white hover:button-primary text-gray-900 hover:text-white"
                                ].join(" ")}
                                onClick={() =>
                                  setOrderSchedule((previous) => ({
                                    ...previous,
                                    [label]: `${current} ${time}`
                                  }))
                                }>
                                {time}
                              </button>
                            </li>
                          ))}
                        </Fragment>
                      )
                    return null
                  })}
                </ul>
              </li>
            ))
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
