// DONE REVIEWING: GITHUB COMMIT ☠️
import {ReactElement, useState, useContext, useEffect} from "react"
import {Pagination} from "@mui/material"
import {useRouter} from "next/router"
import {CategoriesFilter} from "."
import useFetch from "../../hooks/use-fetch"
import {IOurCourseAPI, IResponseAPI} from "../../types"
import EmptyState from "../empty-state"
import Spinner from "../spinner"
import OurCourseItem from "./item"
import {Language} from "../../stores/language"
import {Section} from ".."

interface IOurCourseListProps {
  filterable: boolean
  filterableId?: number
  // eslint-disable-next-line react/require-default-props
  filterableCategory?: string
}

const OurCourseList = function OurCourseList({
  filterable,
  filterableId,
  filterableCategory
}: IOurCourseListProps): ReactElement {
  const router = useRouter()
  const query = router.query as {category_id: string; category: string}
  const [page, setPage] = useState<number>(1)
  // const [perPage, setPerPage] = useState<string | null>(null)
  const [perPage, setPerPage] = useState<string>("10")


  useEffect(() => {
  if (!perPage) setPerPage("10")
}, [perPage])

  const [categoryId, setCategoryId] = useState<null | number>(
    filterableId || Number(query.category_id) || null
  )

  const {data: categoryData} = useFetch<{title: string}>(
    categoryId ? `/front/sections/categories/${categoryId}` : null
  )
  const categoryName = categoryData?.result.name

  const [category, setCategory] = useState<string | null>(filterableCategory || null)

  useEffect(() => {
    if (categoryData?.result.name) {
      setCategory(categoryData.result.name)
    }
  }, [categoryData])

  const {langid, t} = useContext(Language)

  const [ourCourses, setOurCourses] = useState<IOurCourseAPI[]>([])
  // const {data} = useFetch<IResponseAPI<IOurCourseAPI>>(
  //   ["/front/our-courses", categoryId ? ["category_id", categoryId].join("=") : ""].join("?")
  // )
  const {data} = useFetch<IResponseAPI<IOurCourseAPI>>(
    `/front/our-courses?language_id=${langid}&category_id=${categoryId}&page=${page}&limit=${perPage}`
  )

  const handlePageChange = (_: any, page: number) => {
    setPage(page) // Update the page state with the new page number

    const queriesArray: string[] = []
    router.query.page = String(page)
    Object.keys(router.query).forEach((query) => {
      queriesArray.push([query, router.query[query]].join("="))
    })
    router.push(["/our-courses", queriesArray.join("&")].join("?"))
  }

  const handlePerPageChange = (value) => {
    // Update per page state and URL query parameter
    setPerPage(value)
    const queriesArray: string[] = []
    router.query.limit = String(value)
    Object.keys(router.query).forEach((query) => {
      queriesArray.push([query, router.query[query]].join("="))
    })
    // setQueries(queriesArray.join("&"))
    router.push(["/our-courses", queriesArray.join("&")].join("?"))
  }

  useEffect(() => {
    setCategoryId(Number(query.category_id))
  }, [query.category_id])

  useEffect(() => {
    setOurCourses(data?.result?.data || [])
  }, [data?.result?.data?.length])

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
  }, [page, perPage, categoryId])

  useEffect(() => {
    if (data) {
      setOurCourses(data.result?.data || [])
      setLoading(false)
    }
  }, [data])

  if (!data) return <Spinner />

  return (
    <Section title={categoryName ? `${categoryName}` : "Courses"}>
      <div className="my-flex-col gap-5">
        {filterable ? (
          <CategoriesFilter type="courses" id={categoryId} setId={setCategoryId} />
        ) : null}
        {ourCourses.length > 0 ? (
          <div className="my-flex-col gap-3">
            <div className="grid-4 w-full">
              {ourCourses.map(({id, image_info, langs, lessons, rating, reviews, slug}) => {
                return (
                  <OurCourseItem
                    key={id}
                    id={id}
                    image={
                      image_info?.path
                        ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${image_info.path}`
                        : "/default-group-class.png"
                    }
                    title={langs?.find((lang) => Number(lang.language_id) === langid)?.title || ""}
                    about={langs?.find((lang) => Number(lang.language_id) === langid)?.about || ""}
                    lessons={lessons}
                    rating={rating}
                    reviews={reviews}
                    slug={slug}
                  />
                )
              })}
            </div>
            <div style={{width: "100%", display: "flex", justifyContent: "space-evenly"}}>
              <div style={{direction: "ltr"}} className="self-center">
                <label htmlFor="per-page-select" className="label-uppercase mr-2">
                  {t("global.per-page")}
                </label>
                <select
                  id="per-page-select"
                  value={perPage || "10"} // fallback if null
                  onChange={(event) => handlePerPageChange(event.target.value)}
                  className="input force-ltr w-20">
                  {[10, 20, 50].map((value) => (
                    <option key={value} value={String(value)}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{direction: "ltr"}} className="self-center">
                <Pagination
                  size="large"
                  count={data?.result?.last_page}
                  page={data?.result?.current_page}
                  onChange={handlePageChange}
                />
              </div>
            </div>
            {/* <div className="self-center">
              <Pagination
                size="large"
                count={data?.result?.last_page}
                page={data?.result?.current_page}
                onChange={handlePageChange}
              />
            </div> */}
          </div>
        ) : (
          <EmptyState />
        )}
      </div>
    </Section>
  )
}

OurCourseList.defaultProps = {
  filterableId: null
}

export default OurCourseList
