import Image from "next/image"
import Link from "next/link"
import {useRouter} from "next/router"
import {Fragment, useContext, useEffect, useState, useRef} from "react"
import {ArrowRightIcon, XMarkIcon, PlayIcon, PauseIcon} from "@heroicons/react/24/solid"
import {Spinner} from ".."
import useFetch from "../../hooks/use-fetch"
import {Auth} from "../../stores/auth"
import {Language} from "../../stores/language"
import {IConstantAPI, IContentAPI, IHomeStatistics, IResponseAPI} from "../../types"

const host = `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth`

const Header = function Header() {
  const router = useRouter()
  const {langid, t, language} = useContext(Language)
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
    {
      name: t("global.educational-services"),
      id: "educational_services",
      icon: "/approve.png",
      bgColor: "#e4edf9",
      textColor: "#1b449d"
    },
    {
      name: t("global.students-count"),
      id: "registered_students_count",
      icon: "/student.png",
      bgColor: "#f0ecfa",
      textColor: "#7242b8"
    },
    {
      name: t("global.tutors-count"),
      id: "registered_tutors_count",
      icon: "/teacher.png",
      bgColor: "#e7ebee",
      textColor: "#1c3c55"
    },
    {
      name: t("global.courses-count"),
      id: "courses_count",
      icon: "/monitor.png",
      bgColor: "#fef6e1",
      textColor: "#eac634"
    }
  ]

  useEffect(() => {
    if (data) {
      const cb = (element: IContentAPI) => element.name === "header-content"
      setContent(data.result.data.find(cb) as IContentAPI)
    }
  }, [data])

  const isVideo = content?.image_info?.path?.endsWith(".mp4")

  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const videoRefModal = useRef<HTMLVideoElement | null>(null)

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying) // Toggle play/pause state
    }
  }

  const handlePlayPauseModal = () => {
    if (videoRefModal.current) {
      if (isPlaying) {
        videoRefModal.current.pause()
      } else {
        videoRefModal.current.play()
      }
      setIsPlaying(!isPlaying) // Toggle play/pause state
    }
  }

  useEffect(() => {
    // When the video ends, update the play state
    if (videoRef.current) {
      videoRef.current.onended = () => setIsPlaying(false)
    }
  }, [])

  useEffect(() => {
    // When the video ends, update the play state
    if (videoRefModal.current) {
      videoRefModal.current.onended = () => setIsPlaying(false)
    }
  }, [])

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

                  <video
                    ref={videoRef}
                    src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${content.image_info.path}`}
                    className="object-cover"
                    controls={false} // Disable native controls
                  />

                  {/* Play/Pause Button */}
                  <button
                    type="button"
                    className="absolute inset-0 flex items-center justify-center rounded-full p-4 text-white"
                    onClick={handlePlayPause}>
                    {isPlaying ? (
                      <PauseIcon className="h-12 w-12" />
                    ) : (
                      <PlayIcon className="h-12 w-12" />
                    )}
                  </button>
                </div>
              ) : (
                <Image
                  src={
                    language === "ar"
                      ? "/home_ar.jpeg"
                      : `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${content.image_info.path}`
                  }
                  alt="Hero Image"
                  width={600}
                  height={400}
                  className="hero-image"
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
          <ul className="grid-4 px-5 py-10">
            {achievements.map(({name, id, icon, bgColor, textColor}) => (
              <li
                key={name}
                className="my-flex h-[130px] gap-3 rounded-lg p-5 shadow-md"
                style={{backgroundColor: bgColor}} // Dynamic background color
              >
                <div className="flex-col gap-3 rounded-lg" style={{width: "75%"}}>
                  <span className="heading-2 leading-none" style={{color: textColor}}>
                    {statisticsData?.result[id]}
                  </span>
                  <p className="label-uppercase" style={{fontSize: "12px"}}>
                    {name}
                  </p>
                </div>
                {/* <img src={icon} alt={name} className="h-10 w-10" />  */}
                <Image
                  src={icon}
                  alt={name}
                  width={60} // Adjust width in pixels
                  height={60} // Adjust height in pixels
                />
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
                      {t("global.find-the-right-tutor-for-you.")}
                    </h2>
                    <span>
                      {t(
                        "global.tell-us-how-you’d-like-to-learn-to-get-a-personalized-choice-of-tutors"
                      )}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px"
                    }}>
                    <span>{t("global.what-do-you-want-to-learn")}</span>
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
                        {t("global.get-started")}
                        <ArrowRightIcon className="fill-none h-5 w-5 stroke-current" />
                      </button>
                    </div>
                  </div>
                </div>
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

                    <video
                      ref={videoRefModal}
                      src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${content.image_info.path}`}
                      className="object-cover"
                      controls={false} // Disable native controls
                    />

                    {/* Play/Pause Button */}
                    <button
                      type="button"
                      className="absolute inset-0 flex items-center justify-center rounded-full p-4 text-white"
                      onClick={handlePlayPauseModal}>
                      {isPlaying ? (
                        <PauseIcon className="h-12 w-12" />
                      ) : (
                        <PlayIcon className="h-12 w-12" />
                      )}
                    </button>
                  </div>
                ) : (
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
                    className="!static"
                    onLoad={() => setImageLoading(false)}
                    unoptimized // Remove if you've configured a remote image loader
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
