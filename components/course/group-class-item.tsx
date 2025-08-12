// DONE REVIEWING: GITHUB COMMIT 🎉
import {ClipboardIcon, VideoCameraIcon} from "@heroicons/react/24/outline"
import {StarIcon} from "@heroicons/react/24/solid"
import Image from "next/image"
import Link from "next/link"
import {useRouter} from "next/router"
import {ReactElement, useContext} from "react"
import {Currency} from "../../stores/currency"
import {IDateAPI, IReviewAPI, ITutorAPI} from "../../types"

interface IGroupClassItemProps {
  id: number
  image: string
  title: string
  classes: number
  price: number
  tutor: ITutorAPI
  dates: IDateAPI[]
  rating: number
  reviews: IReviewAPI[]
  groupClassSlug: string
}

const GroupClassItem = function GroupClassItem({
  id,
  image,
  title,
  classes,
  price,
  tutor,
  dates,
  rating,
  reviews,
  groupClassSlug
}: IGroupClassItemProps): ReactElement {
  const router = useRouter()
  const {slug} = router.query

  console.log(groupClassSlug)

  const {currency, exchange} = useContext(Currency)
  return (
    <Link
      href={`/group-class/${groupClassSlug ?? slug}`}
      className="my-transition my-flex-col card-white relative p-0 hover:-translate-y-3">
      <Image
        src={image}
        alt={`${title} Group Class Image`}
        fill
        className="!static mb-2 aspect-video !h-[initial] rounded-t-base object-cover"
      />
      <div className="my-flex-col px-2">
        <h3 className="heading-3 mb-2 line-clamp-1">{title}</h3>
        <div className="my-flex mb-2 !justify-start gap-5">
          <div className="my-flex !w-max gap-2">
            <StarIcon className="stroke-none h-5 w-5 fill-yellow-500" />
            <p className="label">{rating || 0} / 5.0</p>
            <span className="label text-gray-500/50">({reviews ? reviews.length : 0})</span>
          </div>
          <div className="my-flex !w-max gap-2">
            <VideoCameraIcon className="fill-none h-5 w-5 stroke-gray-500" />
            <p className="label text-gray-500">{classes}</p>
          </div>
        </div>
        <div className="card-gray-50 my-flex !w-max !justify-start gap-1 p-1">
          <ClipboardIcon className="fill-none h-5 w-5 stroke-gray-500" />
          <p className="label">{dates[0].class_date}</p>
        </div>
      </div>
      <hr className="my-2 w-full text-gray-50" />
      <div className="my-flex-col mb-2 px-2">
        <div className="my-flex !justify-between">
          <div className="my-flex !w-max flex-wrap gap-1">
            <Image
              src={
                tutor?.avatar
                  ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${tutor.avatar}`
                  : "/default-profile-avatar.png"
              }
              alt={`${tutor?.name} Image`}
              fill
              className="!static aspect-square !w-8 rounded-full border-2 border-gray-50 bg-white object-cover"
            />
            <span className="label font-semi-bold text-gray-900">{tutor?.name.split(" ")[0]}</span>
          </div>
          <p className="label font-semi-bold text-gray-900">
            {exchange ? price * exchange : null} {currency?.name.toUpperCase()}
          </p>
        </div>
      </div>
    </Link>
  )
}

export default GroupClassItem
