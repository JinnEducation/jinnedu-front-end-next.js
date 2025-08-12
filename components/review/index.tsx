// DONE REVIEWING: GITHUB COMMIT 🔥
import {StarIcon} from "@heroicons/react/24/solid"
import Image from "next/image"
import {IReviewAPI} from "../../types"

interface IReviewsListProps {
  reviews: IReviewAPI[]
}

const ReviewsList = function ReviewsList({reviews}: IReviewsListProps) {
  return (
    <ul className="w-full space-y-5 divide-y">
      {reviews?.map(({user, stars, comment}) => (
        <li className="my-flex-col items-start gap-3">
          <div className="my-flex !w-max gap-2">
            <Image
              src={
                user.avatar
                  ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${user.avatar}`
                  : "/default-profile-avatar.png"
              }
              alt={`${user.name} Image`}
              fill
              className="!static !w-14 rounded-full border-2 border-gray-50 bg-white object-cover"
            />
            <div className="my-flex-col gap-1">
              <h3 className="heading-3 capitalize">{user.name}</h3>
              <div className="my-flex !w-max gap-1">
                <StarIcon className="h-5 w-5 fill-yellow-500" />
                <p className="label text-gray-500">{stars} / 5</p>
              </div>
            </div>
          </div>
          <blockquote className="body px-2 line-clamp-5">{comment}</blockquote>
        </li>
      ))}
    </ul>
  )
}

export default ReviewsList
