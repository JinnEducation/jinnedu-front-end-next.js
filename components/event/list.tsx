import {useState, useEffect, useContext} from "react"
import {CalendarDaysIcon} from "@heroicons/react/24/outline"
import Link from "next/link"
import {Pagination} from "@mui/material"
import {useRouter} from "next/router"
import {EmptyState, Spinner} from ".."
import useFetch from "../../hooks/use-fetch"
import {Language} from "../../stores/language"
import {IContentAPI, IResponseAPI} from "../../types"
import useWindowSize from "../../hooks/useWindowSize"

const removeHtmlTags = (htmlString) => {
  return htmlString.replace(/<[^>]*>/g, "")
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  })
}

const formatDay = (dateString: string) => {
  const date = new Date(dateString)
  const options = {day: "numeric", month: "long"}
  return date.toLocaleDateString("en-US", options)
}
const getDayNumber = (dateString: string) => {
  const date = new Date(dateString)
  return date.getDate() // Returns the day of the month (1-31)
}

const EventList = function EventList({doFilter}: IEventListProps): ReactElement {
  const {langid, t} = useContext(Language)
  const router = useRouter()
  const [page, setPage] = useState<number>(1)
  const [perPage, setPerPage] = useState<string | null>(null)
  const [queries, setQueries] = useState<string | null>(null)
  const {data} = useFetch<IResponseAPI<IContentAPI>>(["/front/contents/events", queries].join("?"))

  useEffect(() => {
    setPage(data?.result?.current_page || 1)
  }, [data])

  const handlePageChange = (event: React.MouseEvent<unknown>, value: number) => {
    setPage(value)
    const queriesArray: string[] = []
    router.query.page = String(value)
    Object.keys(router.query).forEach((query) => {
      queriesArray.push([query, router.query[query]].join("="))
    })
    setQueries(queriesArray.join("&"))
    router.push(["/events", queriesArray.join("&")].join("?"))
  }

  const handlePerPageChange = (value: string) => {
    setPerPage(value)
    router.query.limit = String(value)
    const queriesArray: string[] = []
    Object.keys(router.query).forEach((query) => {
      queriesArray.push([query, router.query[query]].join("="))
    })
    setQueries(queriesArray.join("&"))
    router.push(["/events", queriesArray.join("&")].join("?"))
  }

  const cleanDescription = (description) => {
    return removeHtmlTags(description)
  }

  const size = useWindowSize()

  if (!data) return <Spinner />
  if (data.result.data.length === 0) return <EmptyState />

  // Group events by month
  const eventsByMonth = data.result.data.reduce((acc, event) => {
    const month = new Date(event.start_date).toLocaleDateString("en-US", {month: "long"})
    if (!acc[month]) {
      acc[month] = []
    }
    acc[month].push(event)
    return acc
  }, {})

  return data ? (
    data.result.data.length !== 0 ? (
      <div>
        {!doFilter ? (
          data.result.data.slice(0, 2).map(({id, langs, start_date , end_date}) => (
            <ul className="my-flex-col gap-3">
              <li
                key={id}
                className="card-white my-transition my-flex flex-wrap !justify-between gap-5 p-8 hover:border-l-8 hover:border-blue-700">
                <div className="my-flex-col !w-max gap-2">
                  <div className="event-date">
                    <CalendarDaysIcon strokeWidth={1.5} className="h-5 w-5 stroke-current" />
                    <p className="label leading-none text-gray-500">{formatDate(start_date)}</p>
                    <span> - </span>
                    <p className="label leading-none text-gray-500">{formatDate(end_date)}</p>
                  </div>
                  <h3 className="heading-3 leading-none">
                    {langs.find((lang) => Number(lang.language_id) === langid)?.title}
                  </h3>
                  {/* <p>
                    {cleanDescription(
                      langs.find((lang) => Number(lang.language_id) === langid)?.description
                    )}
                  </p> */}
                </div>
                <button
                  type="button"
                  className="button button-primary border border-blue-500 text-center">
                  <Link href={`/events/${id}`}>{t("global.view-event")}</Link>
                </button>
                {/* <Link
              href={`/events/${id}`}
              className="label-uppercase my-transition my-flex !w-max gap-3 whitespace-nowrap hover:text-blue-700">
              {t("global.view-more")}{" "}
              <ChevronRightIcon className="stroke-none h-5 w-5 fill-current" />
            </Link> */}
              </li>
            </ul>
          ))
        ) : (
          // eslint-disable-next-line react/jsx-no-useless-fragment
          <>
            {Object.entries(eventsByMonth).map(([month, events]) => (
              <div style={{margin: "30px 30px"}}>
                <h2>{month}</h2>
                <div className="grid-3 mt-4 gap-3" key={month}>
                  {events?.map(({id, langs, start_date, end_date}) => (
                    <Link href={`/events/${id}`}>
                      <ul key={id}>
                        <li className="card-white my-transition my-flex flex-wrap !justify-between gap-5 p-8 hover:border-l-8 hover:border-blue-700">
                          <div className="my-flex-col !w-max gap-2">
                            <div className="flex w-full justify-between gap-5">
                              <div>
                                <div className="event-date">
                                  <div
                                    className=" text-black"
                                    style={{
                                      fontSize: "4rem",
                                      fontWeight: "700",
                                      lineHeight: "64px"
                                    }}>
                                    {getDayNumber(start_date)}
                                  </div>
                                </div>
                                <div>
                                  <p style={{color: "rgb(29 78 216 / var(--tw-bg-opacity))"}}>
                                    {month}
                                  </p>
                                </div>
                              </div>

                              <div>
                                <div className="event-date">
                                  <div
                                    className=" text-black"
                                    style={{
                                      fontSize: "4rem",
                                      fontWeight: "700",
                                      lineHeight: "64px"
                                    }}>
                                    {getDayNumber(end_date)}
                                  </div>
                                </div>
                                <div>
                                  <p style={{color: "rgb(29 78 216 / var(--tw-bg-opacity))"}}>
                                    {month}
                                  </p>
                                </div>
                              </div>
                            </div>
                            <h3 className="heading-3 leading-none" style={{marginTop: "40px"}}>
                              {langs.find((lang) => Number(lang.language_id) === langid)?.title}
                            </h3>
                            {/* <p>
                            {cleanDescription(
                              langs.find((lang) => Number(lang.language_id) === langid)?.description
                            )}
                          </p> */}
                          </div>
                          {/* <button
                          type="button"
                          className="button button-primary border border-blue-500 text-center">
                          <Link href={`/events/${id}`}>{t("global.view-event")}</Link>
                        </button> */}
                        </li>
                      </ul>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-evenly",
                marginTop: "30px"
              }}>
              <div>
                <label htmlFor="per-page-select" className="label-uppercase mr-2">
                  {t("global.per-page")}
                </label>
                <select
                  id="per-page-select"
                  value={perPage}
                  onChange={(event) => handlePerPageChange(event.target.value)}
                  className="input w-20">
                  {[10, 20, 50].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Pagination
                  size="large"
                  count={data.result.last_page}
                  page={page}
                  onChange={handlePageChange}
                />
              </div>
            </div>
          </>
        )}
      </div>
    ) : (
      <EmptyState />
    )
  ) : (
    <Spinner />
  )
}

export default EventList
