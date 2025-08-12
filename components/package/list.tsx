// DONE REVIEWING: GITHUB COMMIT
import {CalendarDaysIcon} from "@heroicons/react/24/outline"
import {Pagination} from "@mui/material"
import Link from "next/link"
import {Fragment, useContext, useEffect, useState, ReactElement} from "react"
import {useRouter} from "next/router"
import {CheckBadgeIcon} from "@heroicons/react/24/solid"
import {Spinner} from ".."
import useFetch from "../../hooks/use-fetch"
import {Language} from "../../stores/language"
import {IContentAPI, IResponseAPI} from "../../types"
import {Currency} from "../../stores/currency"
import client from "../../plugins/client"
import {Auth} from "../../stores/auth"
import {filterStringFromHTML} from "../../plugins"
import useWindowSize from "../../hooks/useWindowSize"

// Define a function to remove HTML tags
const removeHtmlTags = (htmlString) => {
  return htmlString.replace(/<[^>]*>/g, "")
}
interface IPackageListProps {
  doFilter: boolean
}

// export default function PackagesList() {
const PackageList = function PackageList({doFilter}: IPackageListProps): ReactElement {
  const {langid, t} = useContext(Language)

  const size = useWindowSize()

  const router = useRouter()
  const auth = useContext(Auth)
  const {currency, exchange} = useContext(Currency)
  const handleOrderPackage = function handleOrderPackage(packageId: number) {
    if (auth.ready)
      if (!auth.token)
        window.location.assign(
          [
            `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in`,
            ["back", window.location.pathname].join("=")
          ].join("?")
        )
      else {
        client(
          [`/front/orders/package/${packageId}`, ["currency_id", currency?.id].join("=")].join("?"),
          {method: "POST"}
        )?.then((response) => {
          const path = [
            `/checkout/${response.result.id}`,
            ["price", Number(response.result.price)].join("=")
          ].join("?")

          router.push(path)
        })
      }
  }
  const [page, setPage] = useState<number>(1) // Initialize page state with 1
  const [perPage, setPerPage] = useState<string | null>(null)
  const [queries, setQueries] = useState<string | null>(null)
  // const {data: medias} = useFetch<IResponseSingleAPI<Result>>(
  //   ["/front/contents/images", queries].join("?")
  // )
  const {data, error} = useFetch<IResponseAPI<IContentAPI>>(
    ["/front/contents/packages", queries].join("?")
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
    router.push(["/packages", queriesArray.join("&")].join("?"))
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
    router.push(["/packages", queriesArray.join("&")].join("?"))
  }

  // Function to remove HTML tags from description
  const cleanDescription = (description) => {
    return removeHtmlTags(description)
  }

  if (error) return null
  return !data ? (
    <Spinner />
  ) : data.result.data.length === 0 ? null : (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        padding: "1rem",
        justifyContent: !doFilter ? "center" : "flex-start"
      }}>
      {!doFilter ? (
        data.result.data?.slice(0, 2).map((element) => (
          <div
            key={element.id}
            style={{
              width: size.width > 1025 ? "calc(30% - 1rem)" : "100%",
              margin: "0px 60px"
            }}
            className="my-transition card-white p-8 hover:scale-105 hover:border-blue-700">
            <div className="package-head">
              <p className="mb-2">
                {element.langs.find((lang) => Number(lang.language_id) === langid)?.title}
              </p>
              <span
                className="leading-none"
                style={{
                  fontSize: "1.250rem",
                  fontWeight: "600",
                  lineHeight: "1",
                  color: "rgb(17 24 39 / var(--tw-text-opacity))"
                }}>
                <span
                  className="text-blue-700"
                  style={{
                    fontSize: "2.125rem"
                  }}>
                  {Number(exchange ? element.package?.price * exchange : null)}
                </span>{" "}
                {currency?.name.toUpperCase()}
              </span>
            </div>
            {/* <p className="body-sm mb-5 line-clamp-2">
              {filterStringFromHTML(
                element.langs.find((lang) => Number(lang.language_id) === langid)?.description
              )}
            </p> */}
            {element.package ? (
              <Fragment>
                <hr className="my-5 w-full border border-gray-100" />
                <ul className="my-flex-col mb-7 gap-1">
                  <li className="label my-flex !w-max gap-2 leading-none">
                    <CheckBadgeIcon className="h-5 w-5 shrink-0 text-blue-700" />
                    <span>{element.package.group_class_count}</span> {t("global.group-classes")}
                  </li>
                  <li className="label my-flex !w-max gap-2 leading-none">
                    <CheckBadgeIcon className="h-5 w-5 shrink-0 text-blue-700" />
                    <span>{element.package.private_lesson_count}</span>
                    {t("global.private-lessons")}
                  </li>
                </ul>
                <div className="my-flex justify-center">
                  <Link href={`/packages/${element.id}`}>
                    <button
                      type="button"
                      className="button mt-auto text-blue-700"
                      style={{color: "rgb(29 78 216 / var(--tw-text-opacity))"}}>
                      {t("global.view-all-features")}
                    </button>
                  </Link>
                </div>
                <div className="my-flex justify-center">
                  <button
                    type="button"
                    className="button package-button mt-auto"
                    onClick={() => handleOrderPackage(element.id)}>
                    {t("global.order-package")}
                  </button>
                </div>
              </Fragment>
            ) : null}
          </div>
        ))
      ) : (
        // eslint-disable-next-line react/jsx-no-useless-fragment
        <>
          {data.result.data?.map((element) => (
            <div
              key={element.id}
              style={{
                width: size.width > 1025 ? "calc(30% - 1rem)" : "100%",
                margin: size.width > 1025 ? "20px 25px" : "10px 0px",
                padding: size.width > 1025 ? "2rem" : "1rem"
              }}
              className="my-transition card-white hover:scale-105 hover:border-blue-700">
              <div className="package-head">
                <h3 className="heading-3 mb-1">
                  {element.langs.find((lang) => Number(lang.language_id) === langid)?.title}
                </h3>
                <span
                  className="leading-none"
                  style={{
                    fontSize: "1.250rem",
                    fontWeight: "600",
                    lineHeight: "1",
                    color: "rgb(17 24 39 / var(--tw-text-opacity))"
                  }}>
                  <span
                    className="text-blue-700"
                    style={{
                      fontSize: "2.125rem"
                    }}>
                    {Number(exchange ? element.package?.price * exchange : null)}
                  </span>{" "}
                  {currency?.name.toUpperCase()}
                </span>
              </div>
              {/* <p className="body-sm mb-5 line-clamp-2">
                {filterStringFromHTML(
                  element.langs.find((lang) => Number(lang.language_id) === langid)?.description
                )}
              </p> */}
              {element.package ? (
                <Fragment>
                  <hr className="my-5 w-full border border-gray-100" />
                  <ul className="my-flex-col mb-7 gap-1">
                    <li className="label my-flex !w-max gap-2 leading-none">
                      <CheckBadgeIcon className="h-5 w-5 shrink-0 text-blue-700" />
                      <span>{element.package.group_class_count}</span> {t("global.group-classes")}
                    </li>
                    <li className="label my-flex !w-max gap-2 leading-none">
                      <CheckBadgeIcon className="h-5 w-5 shrink-0 text-blue-700" />
                      <span>{element.package.private_lesson_count}</span>
                      {t("global.private-lessons")}
                    </li>
                  </ul>
                  <div className="my-flex justify-center">
                    <Link href={`/packages/${element.id}`}>
                      <button
                        type="button"
                        className="button mt-auto text-blue-700"
                        style={{color: "rgb(29 78 216 / var(--tw-text-opacity))"}}>
                        {t("global.view-all-features")}
                      </button>
                    </Link>
                  </div>
                  <div className="my-flex justify-center">
                    <button
                      type="button"
                      className="button package-button mt-auto"
                      onClick={() => handleOrderPackage(element.id)}>
                      {t("global.order-package")}
                    </button>
                  </div>
                </Fragment>
              ) : null}
            </div>
          ))}
        </>
      )}
    </div>
  )
}
export default PackageList
