// DONE REVIEWING: GITHUB COMMIT ☠️
import {ReactElement, useContext, useEffect, useState} from "react"
import useFetch from "../../hooks/use-fetch"
import {IResponseAPI, ISectionAPI} from "../../types"
import {Language} from "../../stores/language"

/* eslint no-unused-vars: "off" */
interface ICategoriesFilterProps {
  type?: "classes" | "courses" | null
  id: number | null
  setId: (id: number | null) => void
}

interface ICategoriesFilterItemProp extends ICategoriesFilterProps {
  value: number | null
  title: string
}

const CategoriesFilterItem = function CategoriesFilterItem({
  type,
  id,
  setId,
  value,
  title
}: ICategoriesFilterItemProp): ReactElement {
  return (
    <li>
      <button
        type="button"
        className={[
          "button button-primary",
          id === value ? "button-primary" : "button-white text-gray-900"
        ].join(" ")}
        onClick={() => setId(value)}>
        {title}
      </button>
    </li>
  )
}

CategoriesFilterItem.defaultProps = {type: null}

const CategoriesFilter = function CategoriesFilter({
  type,
  id,
  setId
}: ICategoriesFilterProps): ReactElement | null {
  const {data} = useFetch<IResponseAPI<ISectionAPI>>("/front/sections/categories")
  const [categories, setCategories] = useState<ISectionAPI[] | null>(null)
  const {langid, t} = useContext(Language)
  useEffect(() => {
    if (data && type)
      setCategories(data.result.data.filter((category) => Number(category[type]) > 0))
  }, [data, type])

  return categories ? (
    categories.length !== 0 ? (
      <ul className="my-flex flex-wrap !justify-start gap-3">
        <CategoriesFilterItem id={id} setId={setId} value={null} title={t("global.all") || ""} />
        {categories.map(({id: categoryId, langs}) => (
          <CategoriesFilterItem
            key={categoryId}
            id={id}
            setId={setId}
            value={categoryId}
            title={langs?.find((lang) => Number(lang.language_id) === langid)?.title || ""}
          />
        ))}
      </ul>
    ) : null
  ) : null
}

CategoriesFilter.defaultProps = {type: null}

export default CategoriesFilter
