import {PlayIcon} from "@heroicons/react/24/outline"
import Link from "next/link"
import {useRouter} from "next/router"
import {useContext, useEffect, useState} from "react"
import {Spinner} from ".."
import useFetch from "../../hooks/use-fetch"
import {Language} from "../../stores/language"
import {IContentAPI, IResponseSingleAPI, IHomeStatistics, IResponseAPI} from "../../types"
import Fancybox from "../Fancybox"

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

const Header = function Header() {
  const router = useRouter()
  const {t} = useContext(Language)
  const {data} = useFetch<IResponseAPI<IContentAPI>>("/front/contents/pages")
  const {data: statisticsData} = useFetch<IResponseAPI<IHomeStatistics>>("/front/statistics/home")
  const {data: mediaData, error: mediaError} = useFetch<IResponseSingleAPI<Result>>(
    "/front/contents/videos?q=home&status=0"
  )

  const [content, setContent] = useState<IContentAPI | null>(null)
  const [inputValue, setInputValue] = useState<string | null>(null)

  useEffect(() => {
    if (data) {
      const cb = (element: IContentAPI) => element.name === "header-content"
      setContent(data.result.data.find(cb) as IContentAPI)
    }
  }, [data])

  useEffect(() => {
    if (inputValue) {
      if (typeof window !== "undefined") {
        document.addEventListener("keydown", (e) => {
          if (e.key === "Enter") {
            router.push(["/tutors", ["full_name", inputValue].join("=")].join("?"))
          }
        })
      }
    }
  }, [inputValue, router])

  const achievements = [
    {name: t("global.experience-tutors"), id: "experience_tutors"},
    {name: t("global.tutor-nationalities"), id: "tutors_nationalities"},
    {name: t("global.5-stars-tutor-reviews"), id: "five_stars_tutor_reviews"},
    {name: t("global.subjects-taught"), id: "subjects_taught"}
  ]

  return (
    <header className="mb-10">
      <div className="my-container">
        {data && content ? (
          <div className="my-flex-col !items-center !justify-center gap-5 xl:flex-row">
            <div className="relative flex-1 mix-blend-darken">
              <div className="relative w-full">
                <Fancybox
                  options={{
                    Carousel: {
                      infinite: false
                    }
                  }}>
                  {mediaData && mediaData.result.data.length > 0 ? (
                    (() => {
                      const {id, image_info, media} = mediaData.result.data[0]
                      return (
                        <Link
                          key={id}
                          data-fancybox="home"
                          href={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${image_info?.path}`}
                          className="my-transition my-flex-col card-white gap-3 hover:-translate-y-3">
                          <div className="relative aspect-video w-full overflow-hidden rounded-base">
                            <div className="my-flex absolute inset-0 z-10 h-full w-full bg-gray-900/50">
                              <PlayIcon className="h-10 w-10 stroke-white" />
                            </div>
                            {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                            <video
                              src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${image_info?.path}`}
                              className="object-cover">
                              <track kind="video" />
                            </video>
                          </div>
                        </Link>
                      )
                    })()
                  ) : (
                    <p>No videos available</p>
                  )}
                </Fancybox>
              </div>
            </div>
          </div>
        ) : (
          <Spinner />
        )}
        {statisticsData ? (
          <ul className="grid-4 card-white px-5 py-10">
            {achievements.map(({name, id}) => (
              <li key={name} className="my-flex flex-col gap-3">
                <span className="heading-2 leading-none text-blue-700">
                  {statisticsData?.result[id]}
                </span>
                <p className="label-uppercase">{name}</p>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </header>
  )
}

export default Header
