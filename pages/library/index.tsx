// DONE REVIEWING: GITHUB COMMIT
import {CalendarDaysIcon, DocumentArrowDownIcon, PlayIcon} from "@heroicons/react/24/outline"
import {DocumentIcon, LinkIcon} from "@heroicons/react/24/solid"
import {Pagination} from "@mui/material"
import Image from "next/image"
import Link from "next/link"
import {useRouter} from "next/router"
import {Fragment, useEffect, useState, useContext} from "react"
import {Section} from "../../components"
import {Language} from "../../stores/language"
import useFetch from "../../hooks/use-fetch"
import Fancybox from "../../components/Fancybox"
import {IResponseSingleAPI} from "../../types"

export interface mediaObject {
  id: number
  name: string
  file: string
  type: string
  extention: string
  path: string
  size: number
  status: number
  sortable: number
  likes: number
  views: number
  token: null
  user_id: number
  created_at: string
  updated_at: string
  deleted_at: null
  title: null
  link: null
  type_id: number | null
  image_info: {
    id: number
    name: string
    file: string
    type: string
    extention: string
    path: string
    size: number
    status: number
    sortable: number
    likes: number
    views: number
    token: string
    user_id: number
    ipaddress: string
    created_at: Date
    updated_at: Date
    deleted_at: Date
  }
  media: Array<{
    id: number
    post_id: number
    media_id: number
    language_id: number
    status: number
    main: number
    sortable: number
    likes: number
    views: number
    user_id: number
    ipaddress: string
    created_at: Date
    updated_at: Date
    deleted_at: Date
    media: {
      id: number
      name: string
      file: string
      type: string
      extention: string
      path: string
      size: number
      status: number
      sortable: number
      likes: number
      views: number
      token: string
      user_id: number
      ipaddress: string
      created_at: Date
      updated_at: Date
      deleted_at: Date
    }
  }>
}

export interface Result {
  current_page: number
  data: mediaObject[]
  first_page_url: string
  from: number
  last_page: number
  last_page_url: string
  next_page_url: string
  path: string
  per_page: number
  prev_page_url: null
  to: number
  total: number
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  })
}
// DONE REVIEWING
const LibraryImages = function LibraryImages() {
  const {t} = useContext(Language)

  const router = useRouter()
  const [page, setPage] = useState<number>(1) // Initialize page state with 1
  const [perPage, setPerPage] = useState<string | null>(null)
  const [queries, setQueries] = useState<string | null>(null)
  const {data: medias} = useFetch<IResponseSingleAPI<Result>>(
    ["/front/contents/images", queries].join("?")
  )

  useEffect(() => {
    // Set the initial page number based on the fetched data
    setPage(medias?.result?.current_page || 1)
  }, [medias])

  const handlePageChange = (event: React.MouseEvent<unknown>, value: number) => {
    setPage(value) // Update the page state with the new page number
    const queriesArray: string[] = []
    router.query.page = String(value)
    Object.keys(router.query).forEach((query) => {
      queriesArray.push([query, router.query[query]].join("="))
    })
    setQueries(queriesArray.join("&"))
    router.push(["/library", queriesArray.join("&")].join("?"))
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
    router.push(["/library", queriesArray.join("&")].join("?"))
  }

  return (
    <Fancybox
      options={{
        Carousel: {
          infinite: false
        }
      }}>
      <div>
        <div className="grid-3">
          {medias?.result?.data?.length
            ? medias?.result?.data?.map(({id, image_info, title, created_at}) => (
                <Link
                  key={id}
                  data-fancybox="gallery"
                  href={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${image_info?.path}`}
                  className="my-transition my-flex-col card-white gap-3 hover:-translate-y-3">
                  <div className="relative aspect-video w-full overflow-hidden rounded-base">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${image_info?.path}`}
                      alt="Image"
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="my-flex-col">
                    <h3 className="heading-3 mb-2 leading-tight">{title}</h3>
                    <div className="my-flex label !justify-start gap-2 text-gray-500">
                      <CalendarDaysIcon className="fill-none h-5 w-5 stroke-current" />
                      <p>{formatDate(created_at)}</p>
                    </div>
                  </div>
                </Link>
              ))
            : null}
        </div>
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
              count={medias?.result?.last_page}
              page={page} // Pass the page state here
              onChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </Fancybox>
  )
}

// DONE REVIEWING
const LibraryVideos = function LibraryVideos() {
  const {t} = useContext(Language)

  const router = useRouter()
  const [page, setPage] = useState<number>(1) // Initialize page state with 1
  const [perPage, setPerPage] = useState<string | null>(null)
  const [queries, setQueries] = useState<string | null>(null)
  const {data: medias} = useFetch<IResponseSingleAPI<Result>>(
    ["/front/contents/videos", queries].join("?")
  )

  useEffect(() => {
    // Set the initial page number based on the fetched data
    setPage(medias?.result?.current_page || 1)
  }, [medias])

  const handlePageChange = (event: React.MouseEvent<unknown>, value: number) => {
    setPage(value) // Update the page state with the new page number
    const queriesArray: string[] = []
    router.query.page = String(value)
    Object.keys(router.query).forEach((query) => {
      queriesArray.push([query, router.query[query]].join("="))
    })
    setQueries(queriesArray.join("&"))
    router.push(["/library", queriesArray.join("&")].join("?"))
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
    router.push(["/library", queriesArray.join("&")].join("?"))
  }

  return (
    <Fancybox
      options={{
        Carousel: {
          infinite: false
        }
      }}>
      <div>
        <div className="grid-3">
          {medias?.result?.data.length
            ? medias?.result?.data?.map(({id, created_at, image_info, name, media}) => (
                <Link
                  key={id}
                  data-fancybox="gallery"
                  // href={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/${media?.[0]?.media?.path}`}
                  href={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${image_info?.path}`}
                  className="my-transition my-flex-col card-white gap-3 hover:-translate-y-3">
                  <div className="relative aspect-video w-full overflow-hidden rounded-base">
                    <div className="my-flex absolute inset-0 z-10 h-full w-full bg-gray-900/50">
                      <PlayIcon className="h-10 w-10 stroke-white" />
                    </div>
                    {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                    <video
                      src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${media?.[0]?.media?.path}`}
                      className="object-cover">
                      <track kind="video" />
                    </video>
                  </div>
                  <div className="my-flex-col">
                    <h3 className="heading-3 mb-2 leading-tight">{name}</h3>
                    <div className="my-flex label !justify-start gap-2 text-gray-500">
                      <CalendarDaysIcon className="fill-none h-5 w-5 stroke-current" />
                      <p>{formatDate(created_at)}</p>
                    </div>
                  </div>
                </Link>
              ))
            : null}
        </div>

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
              count={medias?.result?.last_page}
              page={page} // Pass the page state here
              onChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </Fancybox>
  )
}

// DONE REVIEWING
const LibraryDocuments = function LibraryDocuments() {
  const {t} = useContext(Language)

  const router = useRouter()
  const [page, setPage] = useState<number>(1) // Initialize page state with 1
  const [perPage, setPerPage] = useState<string | null>(null)
  const [queries, setQueries] = useState<string | null>(null)
  const {data: medias} = useFetch<IResponseSingleAPI<Result>>(
    ["/front/contents/documents", queries].join("?")
  )


  useEffect(() => {
    // Set the initial page number based on the fetched data
    setPage(medias?.result?.current_page || 1)
  }, [medias])

  const handlePageChange = (event: React.MouseEvent<unknown>, value: number) => {
    setPage(value) // Update the page state with the new page number
    const queriesArray: string[] = []
    router.query.page = String(value)
    Object.keys(router.query).forEach((query) => {
      queriesArray.push([query, router.query[query]].join("="))
    })
    setQueries(queriesArray.join("&"))
    router.push(["/library", queriesArray.join("&")].join("?"))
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
    router.push(["/library", queriesArray.join("&")].join("?"))
  }

  return (
    <Fancybox
      options={{
        Carousel: {
          infinite: false
        }
      }}>
      <div>
        <div className="grid-3">
          {medias?.result?.data?.length
            ? medias?.result?.data?.map(({id, title, image_info, size, created_at}) => (
                <Link
                  key={id}
                  href={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${image_info?.path}`}
                  className="my-transition my-flex card-white gap-3 hover:-translate-y-3">
                  <div className="card-white my-flex aspect-square !w-32 overflow-hidden">
                    <DocumentIcon className="stroke-none h-10 w-10 fill-blue-700" />
                  </div>
                  <div className="my-flex-col">
                    <h3 className="heading-3 mb-2 leading-tight">{title}</h3>
                    <div className="my-flex">
                      <div className="my-flex label mr-auto !w-max !justify-start gap-2">
                        <CalendarDaysIcon className="fill-none h-5 w-5 stroke-current" />
                        <p>{formatDate(created_at)}</p>
                      </div>
                      <div className="my-flex label !w-max !justify-start gap-2">
                        <DocumentArrowDownIcon className="fill-none h-5 w-5 stroke-current" />
                        <p>{size}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            : null}
        </div>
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
              count={medias?.result?.last_page}
              page={page} // Pass the page state here
              onChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </Fancybox>
  )
}

// DONE REVIEWING
const LibraryLinks = function LibraryLinks() {
  const {t} = useContext(Language)

  const router = useRouter()
  const [page, setPage] = useState<number>(1) // Initialize page state with 1
  const [perPage, setPerPage] = useState<string | null>(null)
  const [queries, setQueries] = useState<string | null>(null)
  const {data: medias} = useFetch<IResponseSingleAPI<Result>>(
    ["/front/contents/links", queries].join("?")
  )

  useEffect(() => {
    // Set the initial page number based on the fetched data
    setPage(medias?.result?.current_page || 1)
  }, [medias])

  const handlePageChange = (event: React.MouseEvent<unknown>, value: number) => {
    setPage(value) // Update the page state with the new page number
    const queriesArray: string[] = []
    router.query.page = String(value)
    Object.keys(router.query).forEach((query) => {
      queriesArray.push([query, router.query[query]].join("="))
    })
    setQueries(queriesArray.join("&"))
    router.push(["/library", queriesArray.join("&")].join("?"))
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
    router.push(["/library", queriesArray.join("&")].join("?"))
  }

  return (
    <div>
      <div className="grid-3">
        {medias?.result?.data?.length
          ? medias?.result?.data?.map(({id, title, link, created_at}) => (
              <Link
                key={id}
                href={link || ""}
                className="my-transition my-flex card-white gap-3 hover:-translate-y-3">
                <div className="card-white my-flex aspect-square !w-32 overflow-hidden">
                  <LinkIcon className="stroke-none h-10 w-10 fill-blue-700" />
                </div>
                <div className="my-flex-col">
                  <h3 className="heading-3 mb-2 leading-tight">{title}</h3>
                  <div className="my-flex label !w-max !justify-start gap-2">
                    <CalendarDaysIcon className="fill-none h-5 w-5 stroke-current" />
                    <p>{formatDate(created_at)}</p>
                  </div>
                </div>
              </Link>
            ))
          : null}
      </div>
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
            count={medias?.result?.last_page}
            page={page} // Pass the page state here
            onChange={handlePageChange}
          />
        </div>
      </div>
    </div>
  )
}

const LibraryPage = function LibraryPage() {
  const router = useRouter()
  const {type} = router.query
  const [library, setLibrary] = useState("All")
  const {t} = useContext(Language)
  const libraries = [
    // {
    //   name: "All",
    //   label: t("global.all"),
    //   component: (
    //     <Fragment>
    //       <h2 className="heading-3 mb-5">{t("global.images")}</h2>
    //       <LibraryImages />
    //       <hr className="my-5 h-1 w-full text-gray-50" />
    //       <h2 className="heading-3 mb-5">{t("global.videos")}</h2>
    //       <LibraryVideos />
    //       <hr className="my-5 h-1 w-full text-gray-50" />
    //       <h2 className="heading-3 mb-5">{t("global.documents")}</h2>
    //       <LibraryDocuments />
    //       <hr className="my-5 h-1 w-full text-gray-50" />
    //       <h2 className="heading-3 mb-5">{t("global.links")}</h2>
    //       <LibraryLinks />
    //     </Fragment>
    //   )
    // },
    {name: "images", label: t("global.images"), component: <LibraryImages />},
    {name: "videos", label: t("global.videos"), component: <LibraryVideos />},
    {name: "documents", label: t("global.documents"), component: <LibraryDocuments />},
    {name: "links", label: t("global.links"), component: <LibraryLinks />}
  ]

  useEffect(() => {
    if (type) setLibrary(type.toString())
    else setLibrary("All")
  }, [type])

  return (
    <Section title={t("global.popular-library") || ""}>
      <Fragment>
        <ul
          className="my-flex mb-5 flex-wrap !justify-start gap-3"
          style={{
            listStyle: "none",
            padding: "0px",
            margin: "0px",
            paddingInline: "20px",
            marginBlock: "20px"
          }}>
          {libraries.map(({name, label}) => (
            <li key={name}>
              <button
                type="button"
                className={`button ${
                  name === library ? "button-primary" : "button-white text-gray-900"
                }`}
                onClick={() => {
                  router.push(`/library/?type=${name}`)
                }}>
                {label}
              </button>
            </li>
          ))}
        </ul>
        {libraries.map(({name, component}) => {
          if (name === library) return component
          return null
        })}
      </Fragment>
    </Section>
  )
}

export default LibraryPage
