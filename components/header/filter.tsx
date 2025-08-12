// DONE REVIEWING: GITHUB COMMIT ♾️
import OutsideClickHandler from "react-outside-click-handler"
import {MoonIcon, SunIcon} from "@heroicons/react/24/outline"
import {Slider} from "@mui/material"
import {useRouter} from "next/router"
import {ParsedUrlQuery} from "querystring"
import {useContext, useEffect, useMemo, useState} from "react"
import {createDate} from "../../plugins"
import client from "../../plugins/client"
import {Currency} from "../../stores/currency"
import {Language} from "../../stores/language"
import {IConstantAPI, IResponseAPI} from "../../types"

export interface IQueryAPI extends ParsedUrlQuery {
  full_name: string
  country: string
  native_language: string
  language: string
  specialization: string
  subject: string
  hourly_price_from: string
  hourly_price_to: string
  price_from: string
  price_to: string
  available_hour_from: string
  available_hour_to: string
  time_from: string
  time_to: string
  available_date: string
  category: string
  level: string
  rate: string
  sort_by: string
  category_id: string
  page: string
}

export const className = "h-5 w-5 text-current"
export const availabilities = [
  {icon: <SunIcon className={className} />, hour: ["06:00", "09:00"]},
  {icon: <SunIcon className={className} />, hour: ["09:00", "12:00"]},
  {icon: <SunIcon className={className} />, hour: ["12:00", "15:00"]},
  {icon: <SunIcon className={className} />, hour: ["15:00", "18:00"]},
  {icon: <MoonIcon className={className} />, hour: ["18:00", "21:00"]},
  {icon: <MoonIcon className={className} />, hour: ["21:00", "24:00"]}
]

export const hoursMapping: {[key: string]: string} = {
  "06": "09",
  "09": "12",
  "12": "15",
  "15": "18",
  "18": "21",
  "21": "24"
}

const getDayNameFromDate = (dateString: string) => {
  const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
  const date = new Date(dateString)
  const dayIndex = date.getDay()
  return daysOfWeek[dayIndex]
}

const HeaderFilter = function HeaderFilter() {
  const {t} = useContext(Language)
  const router = useRouter()
  const query = router.query as IQueryAPI
  const {currency, exchange} = useContext(Currency)
  const [fullName, setFullName] = useState<string | null>(null)
  const [country, setCountry] = useState<string | null>(null)
  const [nativeLanguage, setNativeLanguage] = useState<string | null>(null)
  const [language, setLanguage] = useState<string | null>(null)
  const [specialization, setSpecialization] = useState<string | null>(null)
  const [subject, setSubject] = useState<string | null>(null)
  const [price, setPrice] = useState<{from: number; to: number} | null>(null)
  const [hours, setHours] = useState<{from: string[]; to: string[]}>({from: [], to: []})
  const [availableDate, setAvailableDate] = useState<string | null>(null)
  const [availableDateName, setAvailableDateName] = useState<string | null>(null)
  const [page, setPage] = useState<string | null>(null)

  const [schedule, setSchedule] = useState<{date: Date | string; day: string}[]>([])

  const [isPriceOpened, setIsPriceOpened] = useState<boolean>(false)
  const [isAvailableHoursOpened, setIsAvailableHoursOpened] = useState<boolean>(false)
  const [sortBy, setSortBy] = useState<string | null>(null)

  const [countriesData, setCountriesData] = useState<IResponseAPI<IConstantAPI> | null>(null)
  const [languagesData, setLanguagesData] = useState<IResponseAPI<IConstantAPI> | null>(null)
  const [subjectsData, setSubjectsData] = useState<IResponseAPI<IConstantAPI> | null>(null)
  const [specializationsData, setSpecializationsData] = useState<IResponseAPI<IConstantAPI> | null>(
    null
  )

  const sortByData: IConstantAPI[] = [
    {id: "full_name_asc", name: t("global.name-a-z") || ""},
    {id: "full_name_desc", name: t("global.name-z-a") || ""},
    {id: "rating_asc", name: t("global.rating-lowest") || ""},
    {id: "rating_desc", name: t("global.rating-heights") || ""},
    {id: "price_asc", name: t("global.price-lowest") || ""},
    {id: "price_desc", name: t("global.price-highest") || ""}
  ]

  const days = useMemo(
    () => ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    []
  )

  useEffect(() => {
    // setPage('1');

    if (query.full_name) setFullName(query.full_name)
    if (query.country) setCountry(query.country)
    if (query.native_language) setNativeLanguage(query.native_language)
    if (query.language) setLanguage(query.language)
    if (query.specialization) setSpecialization(query.specialization)
    if (query.subject) setSubject(query.subject)

    if (query.hourly_price_from)
      setPrice((previous) => ({from: Number(query.hourly_price_from), to: previous?.to || 50}))
    if (query.hourly_price_to)
      setPrice((previous) => ({from: previous?.from || 5, to: Number(query.hourly_price_to)}))

    if (query.available_hour_from)
      setHours((previous) => ({from: query.available_hour_from.split(","), to: previous.to}))

    if (query.available_hour_to)
      setHours((previous) => ({from: previous.from, to: query.available_hour_to.split(",")}))

    if (query.available_date) setAvailableDate(query.available_date)
    if (query.sort_by) setSortBy(query.sort_by)
  }, [
    query.full_name,
    query.country,
    query.native_language,
    query.language,
    query.specialization,
    query.subject,
    query.hourly_price_from,
    query.hourly_price_to,
    query.available_hour_from,
    query.available_hour_to,
    query.available_date,
    query.sort_by
  ])

  // useEffect(() => {
  //   if (query.page) setPage(query.page)
  //   }, [query.page])
  const filtring = () => {
    const queryObject = {
      full_name: fullName,
      country,
      native_language: nativeLanguage,
      language,
      specialization,
      subject,
      hourly_price_from: price?.from.toString(),
      hourly_price_to: price?.to.toString(),
      available_hour_from: hours.from.join(","),
      available_hour_to: hours.to.join(","),
      available_date: availableDate,
      sort_by: sortBy,
      page
    } as IQueryAPI

    const queryStrings: string[] = []
    Object.keys(queryObject).forEach((key) => {
      if (queryObject[key] && queryObject[key] !== "default-option")
        queryStrings.push([key, queryObject[key]].join("="))
    })

    if (queryStrings.length !== 0) router.push(["/tutors", queryStrings.join("&")].join("?"))
    else if (router.pathname === "/tutors") router.push("/tutors")
  }

  useEffect(() => {
    // const timeoutId = setTimeout(() => {}, 1000)
    filtring()
    // return () => clearTimeout(timeoutId)
    // eslint-disable-next-line
  }, [
    fullName,
    country,
    nativeLanguage,
    language,
    specialization,
    subject,
    price,
    hours,
    availableDate,
    sortBy,
    page
  ])

  useEffect(() => {
    let today = new Date()
    today = new Date(today.setDate(today.getDate() - today.getDay() + 6 - 1))

    const scheduleGenerated = []
    for (let index = 0; index <= 6; index += 1) {
      scheduleGenerated.push({
        date: new Date(today.setDate(today.getDate() + 1)),
        day: days[today.getDay()]
      })
    }

    setSchedule(scheduleGenerated)
  }, [days])
  useEffect(() => {
    if (availableDate) {
      setAvailableDateName(getDayNameFromDate(availableDate))
    }
  }, [availableDate])

  const handlePriceChange = (event: Event, value: number[] | number) => {
    if (typeof value === "object") setPrice({from: value[0], to: value[1]})
  }

  return (
    <div className="mb-10 bg-gray-100">
      <div className="my-container my-flex-col">
        <form className="card-white w-full p-4">
          <div className="my-flex mb-5 flex-wrap !justify-between gap-5">
            <h2 className="heading-2"> {t("global.find-a-tutor")}</h2>
          </div>
          <div className="grid-4 mb-3">
            <div className="my-flex-col">
              <label htmlFor="select-subjects" className="label-uppercase mb-2">
                {t("global.i-want-to-learn")}
              </label>
              <select
                id="select-subjects"
                defaultValue={subject || "default-option"}
                className="input h-full min-h-[3.125rem]"
                onClick={() =>
                  client("/front/constants/subjects")?.then((response) => setSubjectsData(response))
                }
                onChange={(event) => setSubject(event.currentTarget.value)}>
                <option value="default-option">{t("global.subject")}</option>
                {subjectsData?.result.data.map(({id, name}) => (
                  <option key={id} value={id}>
                    {t(`subjects.${name}`)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <OutsideClickHandler onOutsideClick={() => setIsPriceOpened(false)}>
                <div className="my-flex-col relative w-full">
                  <label htmlFor="input-price-from" className="label-uppercase mb-2">
                    {t("global.price-range")}
                  </label>
                  <button
                    type="button"
                    className="label my-flex h-full !justify-start py-4"
                    onClick={() => setIsPriceOpened((previous) => !previous)}>
                    {price?.from || (exchange ? 5 * exchange : null)} {currency?.name.toUpperCase()}{" "}
                    - {price?.to || (exchange ? 50 * exchange : null)}{" "}
                    {currency?.name.toUpperCase()}
                  </button>
                  {isPriceOpened ? (
                    <div className="card-white my-flex-col absolute bottom-0 z-10 translate-y-full transform gap-3 p-5 shadow-lg shadow-black/10">
                      <Slider
                        value={
                          [
                            price?.from || (exchange ? 5 * exchange : 5),
                            price?.to || (exchange ? 50 * exchange : 50)
                          ] || [exchange ? 5 * exchange : 5, exchange ? 50 * exchange : 50]
                        }
                        min={exchange ? 1 * exchange : 1}
                        max={exchange ? 50 * exchange : 50}
                        step={1}
                        marks
                        className="text-blue-700"
                        getAriaLabel={() => "Price"}
                        onChange={handlePriceChange}
                      />
                      <p className="label">
                        {price?.from || (exchange ? 5 * exchange : null)}{" "}
                        {currency?.name.toUpperCase()} -{" "}
                        {price?.to || (exchange ? 50 * exchange : null)}{" "}
                        {currency?.name.toUpperCase()}
                      </p>
                    </div>
                  ) : null}
                </div>
              </OutsideClickHandler>
            </div>

            <div className="my-flex-col">
              <label htmlFor="select-native-language" className="label-uppercase mb-2">
                {t("global.native-language")}
              </label>
              <select
                id="select-native-language"
                defaultValue={nativeLanguage || "default-option"}
                className="input h-full min-h-[3.125rem]"
                onClick={() =>
                  client("/front/constants/languages")?.then((response) => {
                    setLanguagesData(response)
                  })
                }
                onChange={(event) => setNativeLanguage(event.currentTarget.value)}>
                <option value="default-option">{t("global.native-language")}</option>
                {languagesData?.result.data.map(({id, name}) => (
                  <option key={id} value={id}>
                    {t(`languages.${name}`)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <OutsideClickHandler onOutsideClick={() => setIsAvailableHoursOpened(false)}>
                <div className="my-flex-col relative">
                  <label htmlFor="input-available-hour" className="label-uppercase mb-2">
                    {t("global.i-am-available-at")}
                  </label>
                  <button
                    type="button"
                    className="label my-flex hide-scrollbar h-full !justify-start gap-1 overflow-scroll py-4"
                    onClick={() => setIsAvailableHoursOpened((previous) => !previous)}>
                    {availableDateName ? (
                      <span className="card-gray-50 shrink-0 rounded-full border p-2 px-3">
                        {availableDateName?.slice(0, 2)}
                      </span>
                    ) : null}
                    {hours.from.length !== 0
                      ? hours.from.map((hour) => (
                          <span
                            key={hour}
                            style={{listStyle: "none", padding: "0px", margin: "0px"}}
                            className="card-gray-50  shrink-0 rounded-full border p-2 px-3">
                            {hour.split(":")[0]} - {hoursMapping[hour.split(":")[0]]}
                          </span>
                        ))
                      : t("global.any-time")}
                  </button>
                  {isAvailableHoursOpened ? (
                    <div
                      className="card-white my-flex-col absolute bottom-0 translate-y-full transform gap-5 p-3 shadow-lg shadow-black/10"
                      style={{zIndex: "100"}}>
                      <div className="my-flex-col gap-3">
                        <h3 className="label">{t("global.available-hours")}</h3>
                        <ul className="grid-3 w-full !gap-1 p-0">
                          {availabilities.map(({icon, hour}) => (
                            <li
                              key={hour[0]}
                              style={{listStyle: "none", padding: "0px", margin: "0px"}}
                              className="w-full">
                              <button
                                type="button"
                                className={[
                                  "my-flex-col my-transition !items-center gap-3 !outline-none !ring-0",
                                  hours.from.includes(hour[0])
                                    ? "card-blue text-white"
                                    : "card-white hover:card-gray-50 text-blue-700"
                                ].join(" ")}
                                onClick={() => {
                                  if (hours.from.includes(hour[0]))
                                    if (hours.from.length === 1) setHours({from: [], to: []})
                                    else
                                      setHours((previous) => ({
                                        from: previous.from.filter(
                                          (element) => element !== hour[0]
                                        ),
                                        to: previous.to.filter((element) => element !== hour[1])
                                      }))
                                  else
                                    setHours((previous) => ({
                                      from: [...previous.from, hour[0]],
                                      to: [...previous.to, hour[1]]
                                    }))
                                }}>
                                <span className="text-current">{icon}</span>
                                <div className="my-flex-col !items-center">
                                  <span
                                    className={[
                                      "label text-center",
                                      hours.from.includes(hour[0]) ? "text-white" : "text-gray-700"
                                    ].join(" ")}>
                                    {hour[0].split(":")[0]} - {hour[1].split(":")[0]}
                                  </span>
                                </div>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="my-flex-col gap-3">
                        <h3 className="label">{t("global.available-days")}</h3>
                        <ul className="my-flex gap-1 p-0">
                          {schedule.map(({day, date}) => (
                            <li key={day} className="my-flex">
                              <button
                                type="button"
                                className={[
                                  "label hover:card-blue my-transition aspect-square w-full !border !p-0",
                                  availableDate === createDate(date.toLocaleString()).split(" ")[0]
                                    ? "card-blue text-white"
                                    : "card-gray-50 border-gray-100 hover:text-white"
                                ].join(" ")}
                                onClick={() => {
                                  if (availableDate === createDate(date.toString()).split(" ")[0]) {
                                    setAvailableDate(null)
                                    setAvailableDateName(null)
                                  } else {
                                    setAvailableDate(createDate(date.toString()).split(" ")[0])
                                    setAvailableDateName(day)
                                  }
                                }}>
                                {day.slice(0, 2)}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : null}
                </div>
              </OutsideClickHandler>
            </div>
          </div>
          <div className="grid-5">
            <div className="grid-5 col-start-1 col-end-5 w-full items-stretch !gap-1">
              <div className="my-flex-col">
                <label htmlFor="select-specializations" className="label-uppercase sr-only mb-2">
                  {t("global.specialization")}
                </label>
                <select
                  id="select-specializations"
                  defaultValue={specialization || "default-option"}
                  className="input h-full !min-h-[2.25rem] !p-2"
                  onClick={() =>
                    client("/front/constants/specializations")?.then((response) => {
                      setSpecializationsData(response)
                    })
                  }
                  onChange={(event) => setSpecialization(event.currentTarget.value)}>
                  <option value="default-option">{t("global.specialization")}</option>
                  {specializationsData?.result.data.map(({id, name}) => (
                    <option key={id} value={id}>
                      {t(`specializations.${name}`)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="my-flex-col">
                <label htmlFor="select-countries" className="label-uppercase sr-only mb-2">
                  {t("global.country-of-birth")}
                </label>
                <select
                  id="select-countries"
                  defaultValue={country || "default-option"}
                  className="input h-full !min-h-[2.25rem] !p-2"
                  onClick={() =>
                    client("/front/constants/countries")?.then((response) => {
                      setCountriesData(response)
                    })
                  }
                  onChange={(event) => setCountry(event.currentTarget.value)}>
                  <option value="default-option">{t("global.country")}</option>
                  {countriesData?.result.data.map(({id, name}) => (
                    <option key={id} value={id}>
                      {t(`countries.${name}`)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="my-flex-col">
                <label
                  htmlFor="select-also-speaks-language"
                  className="label-uppercase sr-only mb-2">
                  {t("global.also-speaks")}
                </label>
                <select
                  id="select-also-speaks-language"
                  defaultValue={language || "default-option"}
                  className="input h-full !min-h-[2.25rem] !p-2"
                  onClick={() =>
                    client("/front/constants/languages")?.then((response) => {
                      setLanguagesData(response)
                    })
                  }
                  onChange={(event) => setLanguage(event.currentTarget.value)}>
                  <option value="default-option">{t("global.also-speaks")}</option>
                  {languagesData?.result.data.map(({id, name}) => (
                    <option key={id} value={id}>
                      {t(`languages.${name}`)}
                    </option>
                  ))}
                </select>
              </div>
              <div className="my-flex-col">
                <label htmlFor="select-sort-by" className="label-uppercase sr-only mb-2">
                  {t("global.sort-by")}
                </label>
                <select
                  id="select-sort-by"
                  defaultValue={sortBy || "default-option"}
                  className="input h-full !min-h-[2.25rem] !p-2"
                  onChange={(event) => setSortBy(event.currentTarget.value)}>
                  <option value="default-option">{t("global.sort-by")}</option>
                  {sortByData.map(({id, name}) => (
                    <option key={id} value={id}>
                      {name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="my-flex-col">
                <label htmlFor="input-full-name" className="label-uppercase sr-only mb-2">
                  {t("global.full-name")}
                </label>
                <input
                  id="input-full-name"
                  type="text"
                  value={fullName || ""}
                  placeholder={t("global.full-name")?.toString()}
                  className="input !min-h-[2.25rem] !p-2"
                  onChange={(event) => setFullName(event.currentTarget.value)}
                />
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default HeaderFilter
