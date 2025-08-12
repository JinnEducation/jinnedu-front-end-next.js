import {useContext} from "react"
import {CalendarDaysIcon} from "@heroicons/react/24/outline"
import Image from "next/image"
import {useRouter} from "next/router"
import Link from "next/link"
import {Spinner} from "../../components"
import useFetch from "../../hooks/use-fetch"
import {IContentAPI, IResponseSingleAPI} from "../../types"
import {Language} from "../../stores/language"

const EventPage = function EventPage() {
  const router = useRouter()
  const {id} = router.query
  const url = id ? `/front/contents/events/${id}` : ""
  const {data} = useFetch<IResponseSingleAPI<IContentAPI>>(url)
  const {langid} = useContext(Language)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    })
  }

  const eventContent = data?.result.langs?.find((lang) => Number(lang.language_id) === langid)

  return (
    <div className="event-page mb-10 pb-10">
      <div className="my-container">
        {/* Breadcrumb Navigation */}
        <nav className="breadcrumb mb-6">
          <Link href="/">Home</Link> / <Link href="/events">Events</Link> /{" "}
          <span>{eventContent?.title || "Loading..."}</span>
        </nav>

        {/* Main Card Content */}
        {data ? (
          <div className="event-card card-white rounded-lg p-6 shadow-lg">
            {/* Title Section */}
            <h1 className="event-title heading-2 mb-5 text-center">
              {eventContent?.title || "Event Title"}
            </h1>

            <div className="event-date py-5">
              <CalendarDaysIcon strokeWidth={1.5} className="h-5 w-5 stroke-current" />
              <p className="label leading-none text-gray-500">
                {formatDate(data.result.selected_dates[0])}
              </p>
              <span> - </span>
              <p className="label leading-none text-gray-500">
                {formatDate(data.result.selected_dates[data.result.selected_dates.length - 1])}
              </p>
            </div>

            {/* Event Image */}
            <div className="event-image-container relative mb-6 w-full">
              <Image
                src={
                  data.result.image_info.path
                    ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${data.result.image_info.path}`
                    : "/default-profile-avatar.png"
                }
                alt={eventContent?.title || "Event Image"}
                fill
                className="event-image rounded-lg object-cover"
              />
            </div>

            {/* Event Description */}
            <div className="event-description body-lg text-justify leading-relaxed">
              <div
                dangerouslySetInnerHTML={{
                  __html: eventContent?.description || "No description available."
                }}
              />
            </div>

            {/* Back to Events Link */}
            <div className="mt-8 text-center">
              <Link href="/events" className="btn btn-primary">
                Back to Events
              </Link>
            </div>
          </div>
        ) : (
          <Spinner />
        )}
      </div>

      {/* Additional Styling (Optional) */}
      <style jsx>{`
        .breadcrumb a {
          color: #0070f3;
          text-decoration: none;
        }
        .breadcrumb span {
          color: #999;
        }
        .event-card {
          max-width: 800px;
          margin: 0 auto;
        }
        .event-image-container {
          position: relative;
          padding-bottom: 56.25%;
        }
        .event-image {
          object-fit: cover;
        }
        @media (max-width: 640px) {
          .event-title {
            font-size: 1.75rem;
          }
          .event-description {
            font-size: 1rem;
          }
        }
      `}</style>
    </div>
  )
}

export default EventPage
