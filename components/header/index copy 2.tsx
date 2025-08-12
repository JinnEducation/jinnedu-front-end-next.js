import Image from "next/image"
import Link from "next/link"
import {useRouter} from "next/router"
import {Fragment, useContext, useEffect, useState} from "react"
import {ArrowRightIcon, XMarkIcon, PlayIcon} from "@heroicons/react/24/solid"
import {Spinner} from ".."
import useFetch from "../../hooks/use-fetch"
import {Auth} from "../../stores/auth"
import {Language} from "../../stores/language"
import {IConstantAPI, IContentAPI, IHomeStatistics, IResponseAPI} from "../../types"

const host = `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth`

const Header = function Header() {
  const router = useRouter()
  const {langid, t} = useContext(Language)
  const auth = useContext(Auth)
  const {data} = useFetch<IResponseAPI<IContentAPI>>("/front/contents/pages")
  const {data: subjectsData} = useFetch<IResponseAPI<IResponseAPI<IConstantAPI> | null>>(
    "/front/constants/subjects"
  ) // Fetch subjects from API
  const {data: statisticsData} = useFetch<IResponseAPI<IHomeStatistics>>("/front/statistics/home")
  const [content, setContent] = useState<IContentAPI | null>(null)
  const [imageLoading, setImageLoading] = useState<boolean>(true)
  const [inputValue, setInputValue] = useState<string | null>(null)
  const [error, setError] = useState<boolean>(false)
  const [isModalOpen, setModalOpen] = useState<boolean>(false)
  const [selectedSubject, setSelectedSubject] = useState<string>("")

  const options = [{name: t("global.find-tutors"), path: "/tutors"}]

  const achievements = [
    {name: t("global.experience-tutors"), id: "experience_tutors"},
    {name: t("global.tutor-nationalities"), id: "tutors_nationalities"},
    {name: t("global.5-stars-tutor-reviews"), id: "five_stars_tutor_reviews"},
    {name: t("global.subjects-taught"), id: "subjects_taught"}
  ]

  const [isVideoModalOpen, setVideoModalOpen] = useState<boolean>(false)

  useEffect(() => {
    if (data) {
      const cb = (element: IContentAPI) => element.name === "header-content"
      setContent(data.result.data.find(cb) as IContentAPI)
    }
  }, [data])

  const isVideo = content?.image_info?.path?.endsWith(".mp4")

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

  const handleBecomeTutorClick = () => {
    setModalOpen(true)
  }

  const handleModalSubmit = () => {
    if (selectedSubject) {
      setModalOpen(false)
      router.push(
        `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/tutors/?subject=${encodeURIComponent(
          selectedSubject
        )}`
      )
    }
  }

  return (
    <header className="mb-10">
      <div className="my-container">
        {data && content ? (
          <div className="my-flex-col !items-center !justify-center gap-5 xl:flex-row">
            <div className="my-flex-col max-w-lg flex-1">
              <h1 className="heading-1 mb-5 max-w-xl lg:max-w-xl lg:text-xl-3">
                {content.langs.find((lang) => Number(lang.language_id) === langid)?.title}
              </h1>
              {auth.token ? (
                <Fragment>
                  <div className="my-flex-col mb-2 !items-stretch gap-3 sm:flex-row">
                    <input
                      id="website-search"
                      type="search"
                      name="website-search"
                      placeholder={t("global.search-by-tutor-name")?.toString()}
                      className="input"
                      onChange={(event) => {
                        setError(false)
                        setInputValue(event.currentTarget.value)
                      }}
                    />
                    <button
                      type="button"
                      className="button button-primary whitespace-nowrap"
                      onClick={() => {
                        if (inputValue)
                          router.push(["/tutors", ["full_name", inputValue].join("=")].join("?"))
                        else setError(true)
                      }}>
                      {t("global.explore-tutors")}
                    </button>
                  </div>
                  {error ? (
                    <p className="label font-medium text-red-500">{t("global.enter-tutor-name")}</p>
                  ) : null}
                </Fragment>
              ) : null}
              <ul className="my-flex-col mt-3 gap-5 md:flex-row">
                {auth.token ? (
                  options.map(({name, path}) => (
                    <li key={name} style={{listStyle: "none", padding: "0px", margin: "0px"}}>
                      <Link
                        href={path}
                        className="label-uppercase my-transition hover:text-blue-700">
                        {name}
                      </Link>
                    </li>
                  ))
                ) : (
                  <li style={{listStyle: "none", padding: "0px", margin: "0px"}}>
                    <button
                      type="button"
                      className="button button-primary"
                      onClick={handleBecomeTutorClick}>
                      {t("global.become-a-Tutor")}
                    </button>
                  </li>
                )}
              </ul>
            </div>
            <div className="relative max-w-lg flex-1 mix-blend-darken">
              {/* <Image
                src={
                  content.image_info.path
                    ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${content.image_info.path}`
                    : "default-profile-avatar.png"
                }
                alt="Hero Image"
                fill
                loading="eager"
                className="!static grayscale"
                onLoad={() => setImageLoading(false)}
              /> */}
              {isVideo ? (
                <div className="relative">
                  {/* Background Image as Poster */}
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${
                        content.image_info.thumbnail || content.image_info.path
                      })`
                    }}
                  />

                  {/* Video Element */}
                  {/* <video className="h-auto w-full object-cover" muted>
                    <source
                      src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${content.image_info.path}`}
                      type="video/mp4"
                    />
                  </video> */}
                  <video
                    src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${content.image_info.path}`}
                    className="object-cover">
                    <track kind="video" />
                  </video>

                  {/* Play Button */}
                  <button
                    type="button"
                    className="absolute inset-0 flex items-center justify-center rounded-full p-4 text-white"
                    onClick={() => setVideoModalOpen(true)}>
                    <PlayIcon className="h-12 w-12" />
                  </button>
                </div>
              ) : (
                <Image
                  src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${content.image_info.path}`}
                  alt="Hero Image"
                  width={600}
                  height={400}
                  className="grayscale"
                />
              )}

              {/* {imageLoading ? (
                <div className="my-flex absolute inset-0 z-10 h-full bg-white">
                  <Spinner />
                </div>
              ) : null} */}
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

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content select-tutor-modal">
            <button type="button" className="ml-2" onClick={() => setModalOpen(false)}>
              <XMarkIcon className="fill-none h-5 w-5 stroke-current" />
            </button>
            <div>
              <div className="select-tutor-content">
                <div className="left-col mt-4">
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column"
                    }}>
                    <h2 className="modal-header-title mb-3">
                      {t("Find the right tutor for you.")}
                    </h2>
                    <span>
                      {t("Tell us how you’d like to learn to get a personalized choice of tutors")}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px"
                    }}>
                    <span>What do you want to learn?</span>
                    <div className="actions">
                      <select
                        className="input"
                        value={selectedSubject}
                        onChange={(e) => setSelectedSubject(e.target.value)}>
                        <option value="">{t("global.choose-subject")}</option>
                        {subjectsData?.result.data.map((subject) => (
                          <option key={subject.name} value={subject.id}>
                            {subject.name}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="button button-primary"
                        onClick={handleModalSubmit}>
                        {t("Get Started")}
                        <ArrowRightIcon className="fill-none h-5 w-5 stroke-current" />
                      </button>
                    </div>
                  </div>
                </div>
                <Image
                  src={
                    content?.image_info?.path
                      ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${content.image_info.path}`
                      : "/default-profile-avatar.png" // Ensure the fallback is in the public folder
                  }
                  alt="Hero Image"
                  width={585} // Adjust width in pixels
                  height={400} // Adjust height in pixels
                  loading="eager"
                  className="!static grayscale"
                  onLoad={() => setImageLoading(false)}
                  unoptimized // Remove if you've configured a remote image loader
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content" style={{padding: "30px"}}>
            <button
              type="button"
              className="absolute top-4 right-2"
              onClick={() => setVideoModalOpen(false)}>
              <XMarkIcon className="h-6 w-6 text-gray-700" />
            </button>
            <video controls autoPlay className="h-auto w-full">
              <source
                src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${content.image_info.path}`}
                type="video/mp4"
              />
            </video>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
