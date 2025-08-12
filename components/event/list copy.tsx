// DONE REVIEWING: GITHUB COMMIT
import {CalendarDaysIcon} from "@heroicons/react/24/outline"
import {Pagination} from "@mui/material"
import Link from "next/link"
import {ReactElement, useContext, useEffect, useState} from "react"
import {useRouter} from "next/router"
import {EmptyState, Spinner} from ".."
import useFetch from "../../hooks/use-fetch"
import {Language} from "../../stores/language"
import {IContentAPI, IResponseAPI} from "../../types"

// Define a function to remove HTML tags
const removeHtmlTags = (htmlString) => {
  return htmlString.replace(/<[^>]*>/g, "")
}
interface IEventListProps {
  doFilter: boolean
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  })
}
// export default function EventsList() {
const EventList = function EventList({doFilter}: IEventListProps): ReactElement {
  const {langid, t} = useContext(Language)

  const router = useRouter()
  const [page, setPage] = useState<number>(1) // Initialize page state with 1
  const [perPage, setPerPage] = useState<string | null>(null)
  const [queries, setQueries] = useState<string | null>(null)
  // const {data: medias} = useFetch<IResponseSingleAPI<Result>>(
  //   ["/front/contents/images", queries].join("?")
  // )
  const {data} = useFetch<IResponseAPI<IContentAPI>>(
    // "/front/contents/events"
    ["/front/contents/events", queries].join("?")
  )

  useEffect(() => {
    // Set the initial page number based on the fetched data
    setPage(data?.result?.current_page || 1)
  }, [data])

  const handlePageChange = (event: React.MouseEvent<unknown>, value: number) => {
    setPage(value) // Update the page state with the new page number
    const queriesArray: string[] = []
    router.query.page = String(value)
    Object.keys(router.query).forEach((query) => {
      queriesArray.push([query, router.query[query]].join("="))
    })
    setQueries(queriesArray.join("&"))
    router.push(["/events", queriesArray.join("&")].join("?"))
  }

  const handlePerPageChange = (value: string) => {
    // Update per page state and URL query parameter
    setPerPage(value)
    router.query.limit = String(value)
    const queriesArray: string[] = []
    Object.keys(router.query).forEach((query) => {
      queriesArray.push([query, router.query[query]].join("="))
    })
    setQueries(queriesArray.join("&"))
    router.push(["/events", queriesArray.join("&")].join("?"))
  }

  // Function to remove HTML tags from description
  const cleanDescription = (description) => {
    return removeHtmlTags(description)
  }

  return data ? (
    data.result.data.length !== 0 ? (
      <div>
        {!doFilter ? (
          data.result.data.slice(0, 2).map(({id, langs, publish_date}) => (
            <ul className="my-flex-col gap-3">
              <li
                key={id}
                className="card-white my-transition my-flex flex-wrap !justify-between gap-5 p-8 hover:border-l-8 hover:border-blue-700">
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
            {data.result.data.map(({id, langs, publish_date}) => (
              <div>
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-evenly",
                    marginTop: "30px"
                  }}>
                  <ul className="my-flex-col gap-3">
                    <li
                      key={id}
                      className="card-white my-transition my-flex flex-wrap !justify-between gap-5 p-8 hover:border-l-8 hover:border-blue-700">
                      <div className="my-flex-col !w-max gap-2">
                        <div className="event-date">
                          <CalendarDaysIcon strokeWidth={1.5} className="h-5 w-5 stroke-current" />
                          <p className="label leading-none text-gray-500">
                            {formatDate(publish_date)}
                          </p>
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
                      {/* <Link
              href={`/events/${id}`}
              className="label-uppercase my-transition my-flex !w-max gap-3 whitespace-nowrap hover:text-blue-700">
              {t("global.view-more")}{" "}
              <ChevronRightIcon className="stroke-none h-5 w-5 fill-current" />
            </Link> */}
                    </li>
                  </ul>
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
                  count={data?.result?.last_page}
                  page={page} // Pass the page state here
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
