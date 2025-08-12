import React, {useState, useContext} from "react"
import {AcademicCapIcon, UserIcon, LanguageIcon} from "@heroicons/react/24/outline"
import Image from "next/image"
import Link from "next/link"
import {useRouter} from "next/router"
import {Auth} from "../../stores/auth"
import {Language} from "../../stores/language"
import {UserTypes} from "../../enums"
import useWindowSize from "../../hooks/useWindowSize"
import Modal from "./modal" // Import the Modal component

// (other imports remain the same)

// eslint-disable-next-line func-style
function SuggestionTutorItem({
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
  setTutor,
  setIsModalOpened,
  isActive // Destructure the new prop
}: ISuggestionTutorItemProps) {
  const [isHovered] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isModalVisible, setIsModalVisible] = useState(false) // State for modal visibility
  const router = useRouter()

  const handlePlayButtonClick = () => {
    setIsPlaying(true)
    setIsModalVisible(true) // Show the modal
  }

  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "")
  }

  const handleKeyPress = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      handlePlayButtonClick()
    }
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
    <div className="relative flex w-[100%] items-center">
      <div className="suggest-tutor-info">
        <div className="my-flex-col tutor-card gap-5 lg:flex-row">
          {/* <div className="tutor-col "> */}
          <div className={`${isActive ? "border border-blue-500" : ""} tutor-col`}>
            <div className={`${size.width < 1025 ? "my-flex-col suggest" : "my-flex suggest"}`}>
              <div className="col mb-5">
                <Image
                  src={avatar}
                  alt={`${name} Image`}
                  fill
                  className={`!static aspect-video w-full shrink-0 rounded-base object-cover lg:aspect-square ${
                    small ? "max-w-[14rem]" : "max-w-[14rem]"
                  }`}
                />
              </div>
              <div className="col mb-5">
                <Link
                  href={`/tutors/${generateSlug(name)}`}
                  onClick={(e) => {
                    e.preventDefault() // Prevent Next.js client-side navigation
                    localStorage.setItem("tutorId", id)
                    window.location.href = `/tutors/${generateSlug(name)}` // Force reload
                  }}
                  className="heading-3 m-2">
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
                <Link
                  href={`/tutors/${generateSlug(name)}`}
                  onClick={(e) => {
                    e.preventDefault() // Prevent Next.js client-side navigation
                    localStorage.setItem("tutorId", id)
                    window.location.href = `/tutors/${generateSlug(name)}` // Force reload
                  }}
                  className="label mt-5 text-blue-700">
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
      {isHovered &&
        isActive && ( // Check if the tutor is active
          <div
            style={{
              width: size.width > 1025 ? "25%" : "100%",
              display: "flex",
              flexDirection: "column",
              gap: "20px"
            }}>
            <div
              className={`video-container video-container-${id} ${isPlaying ? "playing" : ""}`}
              style={{
                transition: "width 0.3s",
                display: "flex",
                alignItems: "center",
                backgroundImage: `url(${avatar})`,
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center center"
              }}>
              <div
                className="play-button"
                onClick={handlePlayButtonClick}
                onKeyPress={handleKeyPress}
                tabIndex="0"
                role="button"
                aria-label="Play video"
              />
              {/* <iframe
            width="100%"
            height="250"
            src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${video_path}`}
            title="YouTube video player"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          /> */}
            </div>

            <div>
              <button
                type="button"
                className="button button-white w-full border border-blue-500 text-center">
                <Link href={`/tutors/${id}`}>{t("global.view-full-schedule")}</Link>
              </button>
            </div>
          </div>
        )}
      <Modal isVisible={isModalVisible} onClose={() => setIsModalVisible(false)}>
        <iframe
          width="100%"
          height="500"
          src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${video_path}`}
          title="YouTube video player"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </Modal>
    </div>
  )
}

export default SuggestionTutorItem
