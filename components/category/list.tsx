// DONE REVIEWING: GITHUB COMMIT
import {ReactElement, useContext} from "react"
import CategoryItem from "./item"
import {Spinner} from ".."
import useFetch from "../../hooks/use-fetch"
import {Language} from "../../stores/language"
import {IResponseAPI, ISectionAPI} from "../../types"

const CategoryList = function CategoryList(): ReactElement {
  const {langid} = useContext(Language)
  const {data} = useFetch<IResponseAPI<ISectionAPI>>("/front/sections/categories")

  return data ? (
    <ul className="grid-3">
      {data.result.data
        .filter(({type}) => type === "general") // Filter categories by type
        .map(({id, image_info, langs}) => {
          return (
            <CategoryItem
              key={id}
              id={id}
              {...(image_info?.path && {
                image: `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${image_info.path}`
              })}
              title={langs.find((lang) => Number(lang.language_id) === langid)?.title || ""}
              summary={langs.find((lang) => Number(lang.language_id) === langid)?.summary || ""}
            />
          )
        })}
    </ul>
  ) : (
    <Spinner />
  )
}

export default CategoryList
