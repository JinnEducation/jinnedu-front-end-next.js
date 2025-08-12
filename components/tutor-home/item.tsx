import React, {useState, useContext} from "react"
import {AcademicCapIcon, MapPinIcon, LanguageIcon} from "@heroicons/react/24/outline"
import Image from "next/image"
import Link from "next/link"
import {useRouter} from "next/router"
import {Auth} from "../../stores/auth"
import {Language} from "../../stores/language"
import {UserTypes} from "../../enums"
import useWindowSize from "../../hooks/useWindowSize"
import Modal from "./modal" // Import the Modal component
import CalendarGrid from "./calendar"

// eslint-disable-next-line func-style
function TutorHomeItem({
  id,
  avatar,
  name,
  full_name,
  rating,
  country,
  video_path,
  setTutor,
  setIsModalOpened,
  isActive
}: ITutorHomeItemProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const router = useRouter()


  const handlePlayButtonClick = () => {
    setIsPlaying(true)
    setIsModalVisible(true)
  }

  const handleKeyPress = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      handlePlayButtonClick()
    }
  }

  const generateSlug = (name) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "")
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
    <div className="tutor-container">
      {/* Tutor Info (75% width on larger screens) */}
      <div className="tutor-info" style={{width: "100%"}}>
        <div className="my-flex-col tutor-card gap-5 lg:flex-row">
          <div className={`${isActive ? "border border-blue-500" : ""} tutor-col`}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexDirection: "column",
                width: "100%"
              }}>
              <div className="mb-5 h-32 w-32 overflow-hidden rounded-full">
                <Image
                  src={avatar}
                  alt={`${name} Image`}
                  fill
                  className="!static h-full w-full object-cover"
                />
              </div>

              <div className="mb-5 w-full">
                <Link
                  href={`/tutors/${generateSlug(name)}`}
                  onClick={(e) => {
                    e.preventDefault()
                    localStorage.setItem("tutorId", id)
                    router.push(`/tutors/${generateSlug(name)}`)
                  }}
                  className="heading-3 m-2">
                  {name === "undefined undefined" ? full_name : name}
                </Link>
                <div className="my-flex-col" style={{alignItems: "flex-start"}}>
                  {country && (
                    <div className="my-flex label m-2 !w-max gap-1 text-gray-500">
                      <MapPinIcon strokeWidth={1.5} className="h-5 w-5 stroke-current" />
                      {t(`${country}`)}
                    </div>
                  )}
                  <div className="my-flex m-2 mb-5 !w-max gap-5">
                    <div className="label my-flex-col !w-max gap-2 text-gray-700">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, index) => (
                          <span
                            key={index}
                            className={
                              index < Math.round(rating ?? 0) ? "text-yellow-500" : "text-gray-300"
                            }>
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="my-flex w-100 gap-2">
                {(auth?.user?.type === UserTypes.Student || !auth?.user) && (
                  <div className="my-flex gap-2">
                    <button
                      type="button"
                      className="button button-primary w-full"
                      style={{padding: "10px", fontSize: "12px"}}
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

export default TutorHomeItem
