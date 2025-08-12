import React, {useState, useContext} from "react"
import {AcademicCapIcon, UserIcon, LanguageIcon} from "@heroicons/react/24/outline"
import Image from "next/image"
import Link from "next/link"
import {Auth} from "../../stores/auth"
import {Language} from "../../stores/language"
import {ISchedule} from "../schedule"
import {UserTypes} from "../../enums"
import useWindowSize from "../../hooks/useWindowSize"

interface ITutorItemProps {
  small: boolean
  id: number
  avatar: string
  name: string
  full_name: string
  language: string
  subject: string
  students: number
  rating: string
  number_of_reviews: number
  headline: string
  motivation: string
  price: number
  video_path: string
  video_bg: string
  setTutor: React.Dispatch<
    React.SetStateAction<{id: number; name: string; dates: ISchedule<string[]> | null} | null>
  >
  setIsModalOpened: React.Dispatch<React.SetStateAction<boolean>>
}

// eslint-disable-next-line func-style
function TutorItem({
  small,
  id,
  avatar,
  name,
  full_name,
  language,
  subject,
  students,
  number_of_reviews,
  rating,
  headline,
  motivation,
  price,
  video_path,
  video_bg,
  setTutor,
  setIsModalOpened
}: ITutorItemProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isVideoVisible, setIsVideoVisible] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const handlePlayButtonClick = () => {
    setIsPlaying(true)
    const iframe = document.querySelector(`.video-container-${id} iframe`)
    if (iframe) {
      iframe.style.display = "block"
      const {src} = iframe
      iframe.src = `${src}?autoplay=1`
    }
  }

  const handleKeyPress = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      handlePlayButtonClick()
    }
  }

  const handleToggleVideo = () => {
    setIsVideoVisible((prevState) => !prevState)
  }

  const {t} = useContext(Language)
  const auth = useContext(Auth)

  const handleOpenModal = () => {
    if (auth.ready && !auth.token) {
      window.location.assign(
        `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in?back=${window.location.pathname}`
      )
    } else {
      setTutor({id, name, dates: null})
      setIsModalOpened(true)
    }
  }

  const handleMessage = (userId) => {
    if (auth.ready && !auth.token) {
      window.location.assign(
        `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in?back=${window.location.pathname}`
      )
    } else {
      window.location.assign(
        `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/dashboard/chats/private-chat?id=${userId}`
      )
    }
  }

  const size = useWindowSize()

  return (
    <div className="flex">
      <div
        role="button"
        tabIndex={0}
        style={{width: size.width > 1025 ? "80%" : "100%"}}
        onClick={handleToggleVideo}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onKeyPress={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            handleToggleVideo()
          }
        }}>
        <div className="my-flex-col tutor-card gap-5 lg:flex-row">
          <div className="tutor-col">
            <div className={`${size.width < 1025 ? "my-flex-col" : "my-flex"}`}>
              <div className="mb-5 w-1/2">
                <Image
                  src={avatar}
                  alt={`${name} Image`}
                  fill
                  className={`!static aspect-video w-full shrink-0 rounded-base object-cover lg:aspect-square ${
                    small ? "max-w-[14rem]" : "max-w-[14rem]"
                  }`}
                />
              </div>
              <div className="mb-5 w-1/2">
                <Link href={`/tutors/${id}`} className="heading-3 m-2">
                  {name === "undefined undefined" ? full_name : name}
                </Link>
                {subject && (
                  <div className="my-flex label m-2 !w-max gap-1 text-gray-500">
                    <AcademicCapIcon strokeWidth={1.5} className="h-5 w-5 stroke-current" />
                    {t(`subjects.${subject}`)}
                  </div>
                )}
                <div className="my-flex label m-2 !w-max gap-1 text-gray-500">
                  <UserIcon strokeWidth={1.5} className="h-5 w-5 stroke-current" />
                  {students} Students
                </div>
                <div className="my-flex m-2 mt-1 mb-3 !w-max gap-3">
                  <LanguageIcon strokeWidth={1.5} className="h-5 w-5 stroke-current" />
                  <p className="label text-gray-500">
                    {name !== "undefined" ? t("global.speaks") : t(`languages.${language}`)}
                  </p>
                  <div className="label text-black">( {t("global.native")} )</div>
                </div>
                <p className="body m-2 mb-2 font-medium text-gray-900 line-clamp-4">{headline}</p>
                <p className="body-sm m-2 line-clamp-2">{motivation}</p>
                <Link href={`/tutors/${id}`} className="label mt-5 text-blue-700">
                  {t("global.read-more")}
                </Link>
              </div>
              <div>
                <div className="my-flex mb-5 !w-max gap-5">
                  <div className="label my-flex-col !w-max gap-2 text-gray-700">
                    <span className="heading-3 text-gray-900">{[price, "$"].join("")}</span>
                    {t("global.pre-hour")}
                  </div>
                  <div className="label my-flex-col !w-max gap-2 text-gray-700">
                    <span className="heading-3 text-gray-900">⭐{Math.round(rating ?? 0)}</span>
                    {number_of_reviews} {t("global.reviews")}
                  </div>
                </div>
                {(auth?.user?.type === UserTypes.Student || !auth?.user) && (
                  <div className="my-flex-col !w-max">
                    <button
                      type="button"
                      className="button button-primary mb-2 w-full"
                      onClick={handleOpenModal}>
                      {t("global.trial-lesson")}
                    </button>
                    <button
                      type="button"
                      className="button button-white w-full border border-blue-500 text-center"
                      onClick={() => handleMessage(id)}>
                      {t("global.message")}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`video-container video-container-${id} ${isPlaying ? "playing" : ""}`}
        style={{
          width: size.width > 1025 ? (isHovered || isVideoVisible ? "20%" : "0%") : "0%",
          transition: "width 0.3s",
          display: "flex",
          alignItems: "center",
          backgroundImage: `url(${video_bg})`
        }}>
        {!isPlaying && (
          <div
            className="play-button"
            onClick={handlePlayButtonClick}
            onKeyPress={handleKeyPress}
            tabIndex={0}
            role="button"
            aria-label="Play video"
          />
        )}
        <iframe
          width="100%"
          height="250"
          src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${video_path}`}
          title="YouTube video player"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  )
}

export default TutorItem
