import Image from "next/image"
import Link from "next/link"
import {ReactElement} from "react"

interface ICategoryItemProps {
  id: number
  image: string
  title: string
  summary: string
}

const truncateSummary = (summary: string, maxLength: number): string => {
  if (!summary) return ""
  const words = summary.split(" ")
  if (words.length <= maxLength) {
    return summary
  }
  return `${words.slice(0, maxLength).join(" ")}...`
}

const CategoryItem = function CategoryItem({
  id,
  image,
  title,
  summary
}: ICategoryItemProps): ReactElement {
  const truncatedSummary = truncateSummary(summary, 5)

  console.log(image)

  return (
    <li className="my-flex">
      <Link
        href={`/our-courses?category_id=${id}&category=${title}`}
        className="my-flex my-transition card-white gap-3 hover:-translate-y-2">
        {image ? (
          <Image src={image} alt={`${title} Category Image`} fill className="!static !w-10" />
        ) : null}
        <div className="my-flex-col flex-1 !justify-center line-clamp-1">
          <h3 className="heading-3 mb-2">{title}</h3>
          {/* <p className="body-inline leading-tight">{truncatedSummary}</p> */}
        </div>
      </Link>
    </li>
  )
}

export default CategoryItem
