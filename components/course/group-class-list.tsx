import OutsideClickHandler from "react-outside-click-handler"
import {StarIcon} from "@heroicons/react/24/solid"
import {Slider, Pagination} from "@mui/material"
import {useRouter} from "next/router"
import {useContext, useEffect, useState} from "react"
import {TimePicker} from "antd"
import {EmptyState, Spinner} from ".."
import useFetch from "../../hooks/use-fetch"
import {Language} from "../../stores/language"
import {IConstantAPI, IGroupClassAPI, IResponseAPI, ISectionAPI} from "../../types"
import {IQueryAPI} from "../header/filter"
import GroupClassItem from "./group-class-item"
import {Currency} from "../../stores/currency"

interface IGroupClassListProps {
  filterable: boolean
}

const GroupClassList = function GroupClassList({filterable}: IGroupClassListProps) {
  const router = useRouter()
  const query = router.query as IQueryAPI
  const {langid, t} = useContext(Language)
  const {currency} = useContext(Currency)
  const [queries, setQueries] = useState<string | null>(null)
  const {data: groupClasses} = useFetch<IResponseAPI<IGroupClassAPI>>(
    ["/front/group-classes", queries].join("?")
  )

  const {RangePicker} = TimePicker

  const {data: categoriesData} = useFetch<IResponseAPI<ISectionAPI>>(
    ["/front/sections/categories", ["limit", 500].join("=")].join("?")
  )

  const {data: levelsData} = useFetch<IResponseAPI<IConstantAPI>>(
    ["/front/constants/levels", ["limit", 500].join("=")].join("?")
  )

  const [category, setCategory] = useState<string | null>(null)
  const [categoryId, setCategoryId] = useState<string | null>(null)
  const [level, setLevel] = useState<string | null>(null)
  const [hourlyPriceFrom, setHourlyPriceFrom] = useState<string | null>(null)
  const [hourlyPriceTo, setHourlyPriceTo] = useState<string | null>(null)
  const [time, setTime] = useState<{from: string[]; to: string[]}>({from: [], to: []})
  const [timeRange, setTimeRange] = useState([])
  const [rate, setRate] = useState<string | null>(null)
  const [page, setPage] = useState<string | null>(null)
  const [perPage, setPerPage] = useState<string | null>(null)

  const [isTimeOpened, setIsTimeOpened] = useState<boolean>(false)
  const [isRateOpened, setIsRateOpened] = useState<boolean>(false)

  const handlePageChange = (event: Event, value: number[] | number) => {
    if (typeof value === "number") setPage(value.toString())
    const queriesArray: string[] = []
    router.query.page = String(value)
    Object.keys(router.query).forEach((query) => {
      queriesArray.push([query, router.query[query]].join("="))
    })
    setQueries(queriesArray.join("&"))
    router.push(["/group-classes", queriesArray.join("&")].join("?"))
  }

  const handlePerPageChange = (value) => {
    setPerPage(value)
    const queriesArray: string[] = []
    router.query.limit = String(value)
    Object.keys(router.query).forEach((query) => {
      queriesArray.push([query, router.query[query]].join("="))
    })
    setQueries(queriesArray.join("&"))
    router.push(["/group-classes", queriesArray.join("&")].join("?"))
  }

  useEffect(() => {
    if (query.category_id) setCategoryId(query.category_id)
    if (query.category) setCategory(query.category)
    if (query.level) setLevel(query.level)
    if (query.price_from) setHourlyPriceFrom(query.price_from)
    if (query.price_to) setHourlyPriceTo(query.price_to)
    if (query.time_from)
      setTime((previous) => ({from: query.time_from.split(","), to: previous.to}))
    if (query.time_to) setTime((previous) => ({from: previous.from, to: query.time_to.split(",")}))
    if (query.rate) setRate(query.rate)
    if (query.page) setPage(query.page)
  }, [query])

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      const queryObject: {[key: string]: string | null} = {
        category,
        category_id: categoryId,
        level,
        price_from: hourlyPriceFrom,
        price_to: hourlyPriceTo,
        time_from: time.from.join(","),
        time_to: time.to.join(","),
        rate,
        page
      }

      const queryStrings: string[] = []
      Object.keys(queryObject).forEach((key) => {
        if (queryObject[key] && queryObject[key] !== "default-option")
          queryStrings.push([key, queryObject[key]].join("="))
      })

      if (queryStrings.length !== 0) {
        setQueries(queryStrings.join("&"))
        router.push(["/group-classes", queryStrings.join("&")].join("?"))
      } else if (router.pathname === "/group-classes") {
        setQueries(["v", Date.now()].join("="))
        router.push("/group-classes")
      }
    }, 1000)

    return () => clearTimeout(timeoutId)
  }, [category, categoryId, level, hourlyPriceFrom, hourlyPriceTo, time.from, time.to, rate])

  const handlePriceChange = (event: Event, value: number[] | number) => {
    if (typeof value === "number") setRate(value.toString())
  }

  const handleTimeChange = (values) => {
    if (values) {
      const fromTime = values[0].format("HH:mm")
      const toTime = values[1].format("HH:mm")

      setTime({
        from: [fromTime],
        to: [toTime]
      })

      setTimeRange(values)
    } else {
      setTime({from: [], to: []})
      setTimeRange([])
    }
  }

  const clearFilters = () => {
    setCategory(null)
    setCategoryId(null)
    setLevel(null)
    setHourlyPriceFrom(null)
    setHourlyPriceTo(null)
    setTime({from: [], to: []})
    setTimeRange([])
    setRate(null)
    setPage(null)
    setPerPage(null)

    // Clear URL query parameters
    router.push("/group-classes")
  }

  return (
    <div className="my-flex-col gap-5">
      <div className="my-flex-col gap-5">
        {filterable && categoriesData && levelsData ? (
          <div className="my-flex flex-col !items-stretch gap-5 xs:flex-row xs:gap-2">
            <div className="my-flex-col">
              <label htmlFor="input-price-from" className="label-uppercase mb-2">
                {t("global.price")} ({currency?.name.toUpperCase()})
              </label>
              <div className="grid grid-cols-2 gap-1">
                <input
                  id="input-price-from"
                  type="text"
                  value={hourlyPriceFrom || ""}
                  min={0}
                  placeholder={t("global.from") || ""}
                  className="input"
                  onChange={(event) => {
                    const regex = /^[0-9\b]+$/
                    if (event.currentTarget.value === "" || regex.test(event.currentTarget.value))
                      setHourlyPriceFrom(event.currentTarget.value)
                  }}
                />
                <input
                  id="input-price-to"
                  type="text"
                  value={hourlyPriceTo || ""}
                  min={0}
                  placeholder={t("global.to") || ""}
                  className="input"
                  onChange={(event) => {
                    const regex = /^[0-9\b]+$/
                    if (event.currentTarget.value === "" || regex.test(event.currentTarget.value))
                      setHourlyPriceTo(event.currentTarget.value)
                  }}
                />
              </div>
            </div>
            <div className="my-flex-col">
              <label htmlFor="select-levels" className="label-uppercase mb-2">
                {t("global.level")}
              </label>
              <select
                id="select-levels"
                defaultValue={level || "default-option"}
                className="input h-full"
                onChange={(event) => setLevel(event.currentTarget.value)}>
                <option value="default-option">{t("global.all")}</option>
                {levelsData.result.data.map(({id, name}) => (
                  <option key={id} value={id}>
                    {t(`levels.${name}`)}
                  </option>
                ))}
              </select>
            </div>
            <div className="my-flex-col">
              <label htmlFor="select-categories" className="label-uppercase mb-2">
                {t("global.topic")}
              </label>
              <select
                id="select-categories"
                defaultValue={category || "default-option"}
                className="input h-full"
                onChange={(event) => setCategory(event.currentTarget.value)}>
                <option value="default-option">{t("global.topic")}</option>
                {categoriesData.result.data.map(({id, langs, classes}) =>
                  classes > 0 ? (
                    <option key={id} value={id}>
                      {langs.find((lang) => Number(lang.language_id) === Number(langid))?.title}
                    </option>
                  ) : null
                )}
              </select>
            </div>
            <div className="my-flex-col relative">
              <label htmlFor="input-available-time" className="label-uppercase mb-2">
                {t("global.time")}
              </label>
              <RangePicker format="HH:mm" value={timeRange} onChange={handleTimeChange} />
            </div>

            <div className="my-flex-col relative">
              <label htmlFor="input-price-from" className="label-uppercase mb-2">
                {t("global.rate")}
              </label>
              <OutsideClickHandler onOutsideClick={() => setIsRateOpened(false)}>
                <button
                  type="button"
                  className="label my-flex h-full !justify-start gap-2 py-4"
                  onClick={() => setIsRateOpened((previous) => !previous)}>
                  {rate} / 5 <StarIcon className="stroke-none h-5 w-5 fill-yellow-500" />
                </button>
                {isRateOpened ? (
                  <div className="card-white my-flex-col absolute bottom-0 z-50 translate-y-full transform !items-stretch gap-3 p-5 shadow-lg shadow-black/10">
                    <Slider
                      value={Number(rate)}
                      min={0}
                      max={5}
                      step={1}
                      marks
                      className="text-blue-700"
                      getAriaLabel={() => "Price"}
                      onChange={handlePriceChange}
                    />
                    <p className="label my-flex !w-max gap-2">
                      {rate} / 5 <StarIcon className="stroke-none h-5 w-5 fill-yellow-500" />
                    </p>
                  </div>
                ) : null}{" "}
              </OutsideClickHandler>
            </div>
            <div className="my-flex">
              <button
                type="button"
                className="button button-primary h-[50px] w-[150px]
              !justify-center p-0"
                onClick={clearFilters}>
                {t("global.clear-filters")}
              </button>
            </div>
          </div>
        ) : null}
      </div>
      {groupClasses ? (
        groupClasses.result.data.length !== 0 ? (
          <div className="my-flex-col gap-3">
            <div className="grid-4 w-full">
              {groupClasses.result.data.map(
                ({id, image_info, langs, classes, price, tutor, dates, rating, reviews, slug}) => {
                  return (
                    <GroupClassItem
                      key={id}
                      id={id}
                      image={
                        image_info?.path
                          ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${image_info.path} `
                          : "/default-group-class.png"
                      }
                      title={langs.find((lang) => Number(lang.language_id) === langid)?.title || ""}
                      classes={classes}
                      price={price}
                      tutor={tutor}
                      dates={dates}
                      rating={rating}
                      reviews={reviews}
                      groupClassSlug={slug}
                    />
                  )
                }
              )}
            </div>
            <div style={{width: "100%", display: "flex", justifyContent: "space-evenly"}}>
              <div>
                <label htmlFor="per-page-select" className="label-uppercase mr-2">
                  {t("global.per-page")}
                </label>
                <select
                  id="per-page-select"
                  value={perPage}
                  onChange={(event) => handlePerPageChange(event.target.value)}
                  className="input w-20">
                  {[10, 20, 50].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <Pagination
                  size="large"
                  count={groupClasses?.result?.last_page}
                  page={groupClasses?.result?.current_page}
                  onChange={handlePageChange}
                />
              </div>
            </div>
          </div>
        ) : (
          <EmptyState />
        )
      ) : (
        <Spinner />
      )}
    </div>
  )
}

export default GroupClassList
