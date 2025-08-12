// DONE REVIEWING: GITHUB COMMIT
import {StarIcon} from "@heroicons/react/24/solid"
import Image from "next/image"
import Link from "next/link"
import {useRouter} from "next/router"
import {ReactElement, useContext} from "react"
import {filterStringFromHTML} from "../../plugins"
import {IReviewAPI} from "../../types"
import {Language} from "../../stores/language"

interface IOurCourseItemProps {
  id: number
  image: string
  title: string
  about: string
  lessons: number
  rating: number
  reviews: IReviewAPI[]
}

const OurCourseItem = function OurCourseItem({
  id,
  image,
  title,
  about,
  lessons,
  rating,
  reviews,
  slug
}: IOurCourseItemProps): ReactElement {
  const {t} = useContext(Language)
  console.log(title)
  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-") // Replace non-alphanumeric characters with hyphens
      .replace(/(^-|-$)+/g, "") // Remove leading/trailing hyphens
  }
  return (
    <Link
      // href={`/our-courses/${id}`}
      href={`/our-courses/${slug ?? slug}`}
      className="my-transition my-flex-col card-white relative p-2 hover:-translate-y-3">
      <Image
        src={image}
        alt={`${title} Course Image`}
        fill
        className="!static mb-3 aspect-video !h-[initial] rounded-base object-cover"
      />
      <div className="my-flex-col flex-1">
        <h3 className="heading-3 mb-2">{title}</h3>
        {filterStringFromHTML(about).length !== 0 ? (
          <p className="body-sm leading-sung mb-4 line-clamp-3">
            {filterStringFromHTML(about).slice(0, 10).join(" ")}
            {/* show first 20 words */}
          </p>
        ) : null}
        <div className="my-flex mt-auto flex-wrap gap-3">
          <div className="my-flex mr-auto !w-max gap-2">
            <StarIcon className="stroke-none h-5 w-5 fill-yellow-500" />
            <p className="label">{rating || 0} / 5.0</p>
            <span className="label text-gray-500/50">({reviews ? reviews.length : 0})</span>
          </div>
          {/* <p className="label font-semi-bold text-gray-900">
            {lessons} {t("global.lessons")}
          </p> */}
        </div>
      </div>
    </Link>
  )
}

export default OurCourseItem
