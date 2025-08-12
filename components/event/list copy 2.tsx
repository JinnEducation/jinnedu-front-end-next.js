import {useState, useEffect, useContext} from "react"
import {CalendarDaysIcon} from "@heroicons/react/24/outline"
import Link from "next/link"
import {Pagination} from "@mui/material"
import {useRouter} from "next/router"
import {EmptyState, Spinner} from ".."
import useFetch from "../../hooks/use-fetch"
import {Language} from "../../stores/language"
import {IContentAPI, IResponseAPI} from "../../types"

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

  if (!data) return <Spinner />
  if (data.result.data.length === 0) return <EmptyState />

  // Group events by month
  const eventsByMonth = data.result.data.reduce((acc, event) => {
    const month = new Date(event.publish_date).toLocaleDateString("en-US", {month: "long"})
    if (!acc[month]) {
      acc[month] = []
    }
    acc[month].push(event)
    return acc
  }, {})

  return (
    <div>
      {Object.entries(eventsByMonth).map(([month, events]) => (
        <div key={month}>
          <h2>{month}</h2>
          {events.map(({id, langs, publish_date}) => (
            <ul key={id} className="my-flex-col gap-3">
              <li className="card-white my-transition my-flex flex-wrap !justify-between gap-5 p-8 hover:border-l-8 hover:border-blue-700">
                <div className="my-flex-col !w-max gap-2">
                  <div className="event-date">
                    <CalendarDaysIcon strokeWidth={1.5} className="h-5 w-5 stroke-current" />
                    <p className="label leading-none text-gray-500">{formatDate(publish_date)}</p>
                  </div>
                  <h3 className="heading-3 leading-none">
                    {langs.find((lang) => Number(lang.language_id) === langid)?.title}
                  </h3>
                  <p>
                    {cleanDescription(
                      langs.find((lang) => Number(lang.language_id) === langid)?.description
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  className="button button-primary border border-blue-500 text-center">
                  <Link href={`/events/${id}`}>{t("global.view-event")}</Link>
                </button>
              </li>
            </ul>
          ))}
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
    </div>
  )
}

export default EventList
