// DONE REVIEWING: GITHUB COMMIT ♾️
import {CheckIcon, ExclamationCircleIcon, XMarkIcon} from "@heroicons/react/24/outline"
import Link from "next/link"
import {useRouter} from "next/router"
import {Fragment, ReactElement, useContext, useEffect, useState} from "react"
import {Pagination} from "@mui/material"
import client from "../../plugins/client"
import {Currency} from "../../stores/currency"
import {Language} from "../../stores/language"
import {IResponseAPI, ITutorSearchAPI} from "../../types"
import Schedule, {ISchedule} from "../schedule"
import TutorItem from "./item"
import useFetch from "../../hooks/use-fetch"
import Spinner from "../spinner"
import Section from "../section"
import State from "../state"
import useWindowSize from "../../hooks/useWindowSize"

interface ITutorListProps {
  small: boolean
  doFilter: boolean
  tutors?: ITutorSearchAPI[] | null
}

const TutorList = function TutorList({small, doFilter, tutors}: ITutorListProps): ReactElement {
  const {t} = useContext(Language)
  const router = useRouter()
  const {currency} = useContext(Currency)
  const [tutor, setTutor] = useState<{
    id: number
    name: string
    dates: ISchedule<string[]> | null
  } | null>(null)
  const [queries, setQueries] = useState<string | null>(null)
  const [isReady, setIsReady] = useState(false)
  const {data} = useFetch<IResponseAPI<ITutorSearchAPI>>(
    isReady && !tutors ? ["/front/tutors/search", queries].join("?") : ""
  )
  const [isDefault, setIsDefault] = useState(true) // Initially true for the first tutor
  const [activeTutorId, setActiveTutorId] = useState<number | null>(null)

  const handleTutorClick = (id: number) => {
    setActiveTutorId(id) // Set the clicked tutor as active
  }
  const [hoveredTutorId, setHoveredTutorId] = useState(null)

  const handleMouseEnter = (id) => {
    setHoveredTutorId(id)
    setActiveTutorId(id)
    setIsDefault(false) // Disable the default video container
  }

  const handleMouseLeave = () => {
    // Do not reset hoveredTutorId here to keep the video container visible
  }
  const size = useWindowSize()

  useEffect(() => {
    if (router.isReady) {
      setIsReady(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queries])

  useEffect(() => {
    if (doFilter) {
      const queriesArray: string[] = []
      Object.keys(router.query).forEach((query) => {
        queriesArray.push([query, router.query[query]].join("="))
      })
      setQueries(queriesArray.join("&"))
    }
  }, [router.query, doFilter])

  const [week, setWeek] = useState<number>(0)
  const [orderSchedule, setOrderSchedule] = useState<ISchedule<string>>({})
  const [isModalOpened, setIsModalOpened] = useState<boolean>(false)
  const [isSuccess, setIsSuccess] = useState<boolean>(false)
  const [isError, setIsError] = useState<boolean>(false)
  const [isWeekSeeMore, setIsWeekSeeMore] = useState<boolean>(false)

  const isOrderButtonDisabled = tutor === null || Object.keys(orderSchedule).length !== 1

  const handleOrder = function handleOrder() {
    client(
      [`/front/orders/trial-lesson/${tutor?.id}`, ["currency_id", currency?.id].join("=")].join(
        "?"
      ),
      {
        method: "POST",
        body: JSON.stringify(orderSchedule)
      }
    )
      ?.then(() => {
        setIsModalOpened(false)
        setIsSuccess(true)
      })
      .catch((error) => {
        if (JSON.parse(error.message).message === "trial-lesson-dose-not-allow") {
          setIsModalOpened(false)
          setIsError(true)
        }
      })
  }

  const handlePageChange = (_: any, page: number) => {
    router.query.page = String(page)

    const queriesArray: string[] = []
    Object.keys(router.query).forEach((query) => {
      queriesArray.push([query, router.query[query]].join("="))
    })
    router.push(["/tutors", queriesArray.join("&")].join("?"))
  }



  return (
    <Fragment>
      {tutors ? (
        tutors?.length ? (
          <div style={{display: "flex"}}>
            <div style={{width: size.width < 1025 ? "100%" : "100%"}}>
              <div className="my-flex-col gap-3">
                {!doFilter ? (
                  tutors?.map((tutorItem) => (
                    <TutorItem
                      small={small}
                      key={tutorItem.id}
                      id={tutorItem.id}
                      avatar={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${tutorItem?.avatar}`}
                      name={`${tutorItem?.abouts[0]?.first_name} ${tutorItem?.abouts[0]?.last_name}`}
                      full_name={`${tutorItem?.name}`}
                      language={tutorItem?.abouts[0]?.language.name}
                      subject={tutorItem?.abouts[0]?.subject.name}
                      students={tutorItem?.students}
                      number_of_reviews={tutorItem?.number_of_reviews}
                      rating={tutorItem?.rating}
                      headline={tutorItem?.descriptions[0]?.headline}
                      motivation={tutorItem?.descriptions[0]?.motivation}
                      price={tutorItem?.price}
                      setTutor={setTutor}
                      setIsModalOpened={setIsModalOpened}
                    />
                  ))
                ) : (
                  <>
                    {data?.result?.data?.map((tutorItem) => (
                      <TutorItem
                        small={small}
                        key={tutorItem.id}
                        id={tutorItem.id}
                        avatar={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${tutorItem?.avatar}`}
                        name={`${tutorItem?.abouts[0]?.first_name} ${tutorItem?.abouts[0]?.last_name}`}
                        full_name={`${tutorItem?.name}`}
                        language={tutorItem?.abouts[0]?.language.name}
                        subject={tutorItem?.abouts[0]?.subject.name}
                        students={tutorItem?.students}
                        number_of_reviews={tutorItem?.number_of_reviews}
                        rating={tutorItem?.rating}
                        headline={tutorItem?.descriptions[0]?.headline}
                        motivation={tutorItem?.descriptions[0]?.motivation}
                        price={tutorItem?.price}
                        video_path={tutorItem?.videos[0]?.video_path}
                        setTutor={setTutor}
                        setIsModalOpened={setIsModalOpened}
                      />
                    ))}
                    <div className="justify-content flex self-center">
                      <Pagination
                        size="large"
                        count={data?.result?.last_page}
                        page={data?.result?.current_page}
                        onChange={handlePageChange}
                      />
                    </div>
                  </>
                )}
              </div>
            </div>
            {/* <div style={{width: size.width < 1025 ? "20%" : "0%"}}>
              <div className="video-container">
                <iframe
                  width="100%"
                  height="315"
                  src="https://www.youtube.com/"
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div> */}
          </div>
        ) : (
          <Section>
            <State
              image="/not-found.png"
              title={t("global.no-tutors-found") || ""}
              description={t("global.no-tutors-found-p") || ""}
            />
          </Section>
        )
      ) : data ? (
        data?.result?.data?.length ? (
          <div style={{display: "flex"}}>
            <div className="" style={{width: size.width > 1025 ? "100%" : "100%"}}>
              {!doFilter ? (
                data?.result?.data?.slice(0, 3).map((tutorItem, index) => (
                  <TutorItem
                    small={small}
                    key={tutorItem.id}
                    id={tutorItem.id}
                    avatar={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${tutorItem?.avatar}`}
                    name={`${tutorItem?.abouts[0]?.first_name} ${tutorItem?.abouts[0]?.last_name}`}
                    full_name={`${tutorItem?.name}`}
                    language={tutorItem?.abouts[0]?.language.name}
                    subject={tutorItem?.abouts[0]?.subject.name}
                    students={tutorItem?.students}
                    number_of_reviews={tutorItem?.number_of_reviews}
                    rating={tutorItem?.rating}
                    headline={tutorItem?.descriptions[0]?.headline}
                    motivation={tutorItem?.descriptions[0]?.motivation}
                    price={tutorItem?.price}
                    video_path={tutorItem?.videos[0]?.video_path}
                    setTutor={setTutor}
                    setIsModalOpened={setIsModalOpened}
                    hoveredTutorId={hoveredTutorId} // Pass hoveredTutorId
                    onMouseEnter={handleMouseEnter} // Pass mouse enter handler
                    onMouseLeave={handleMouseLeave} // Pass mouse leave handler
                    isActive={activeTutorId === tutorItem.id}
                    isDefault={index === 0 && isDefault}
                    calendar={tutorItem?.calendar}
                    // onTutorClick={handleTutorClick}
                  />
                ))
              ) : (
                <>
                  {data?.result?.data?.map((tutorItem, index) => (
                    <TutorItem
                      small={small}
                      key={tutorItem.id}
                      id={tutorItem.id}
                      avatar={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${tutorItem?.avatar}`}
                      name={`${tutorItem?.abouts[0]?.first_name} ${tutorItem?.abouts[0]?.last_name}`}
                      full_name={`${tutorItem?.name}`}
                      language={tutorItem?.abouts[0]?.language.name}
                      subject={tutorItem?.abouts[0]?.subject.name}
                      students={tutorItem?.students}
                      number_of_reviews={tutorItem?.number_of_reviews}
                      rating={tutorItem?.rating}
                      headline={tutorItem?.descriptions[0]?.headline}
                      motivation={tutorItem?.descriptions[0]?.motivation}
                      price={tutorItem?.price}
                      video_path={tutorItem?.videos[0]?.video_path}
                      setTutor={setTutor}
                      setIsModalOpened={setIsModalOpened}
                      hoveredTutorId={hoveredTutorId} // Pass hoveredTutorId
                      onMouseEnter={handleMouseEnter} // Pass mouse enter handler
                      onMouseLeave={handleMouseLeave} // Pass mouse leave handler
                      isDefault={index === 0 && isDefault}
                      isActive={activeTutorId === tutorItem.id}
                      calendar={tutorItem?.calendar}
                      // onTutorClick={handleTutorClick}
                    />
                  ))}
                  <div className="flex justify-center self-center">
                    <Pagination
                      size="large"
                      count={data?.result?.last_page}
                      page={data?.result?.current_page}
                      onChange={handlePageChange}
                    />
                  </div>
                </>
              )}
            </div>
          </div>
        ) : (
          <Section>
            <State
              image="/not-found.png"
              title={t("global.no-tutors-found") || ""}
              description={t("global.no-tutors-found-p") || ""}
            />
          </Section>
        )
      ) : (
        <Spinner />
      )}
      {isModalOpened ? (
        <div className="my-flex fixed inset-0 z-40 !items-start overflow-scroll bg-gray-900/50 py-10 px-5 backdrop-blur-md">
          <div className="card-white max-h-[40rem] w-full max-w-xl-2 overflow-x-hidden overflow-y-scroll p-5">
            <div className="my-flex mb-5 flex-wrap !justify-between gap-5">
              <h3 className="heading-3 capitalize">
                {t("global.order-with")} {tutor?.name}
              </h3>
              <button
                type="button"
                className="button button-white p-3 text-gray-900"
                onClick={() => setIsModalOpened(false)}>
                <XMarkIcon className="fill-none h-5 w-5 stroke-current" />
              </button>
            </div>
            <div
              className={[
                "my-flex-col hide-scrollbar relative gap-3 overflow-scroll",
                isWeekSeeMore ? "max-h-full" : "max-h-[35rem]"
              ].join(" ")}>
              {tutor ? (
                <Schedule
                  isScroll={false}
                  active
                  label="date"
                  week={week}
                  setWeek={setWeek}
                  tutor={{id: tutor?.id, dates: null}}
                  orderSchedule={orderSchedule}
                  setOrderSchedule={setOrderSchedule}
                />
              ) : null}
              <div
                className={[
                  "my-flex -bottom-10 left-0 right-0 py-10 px-5",
                  isWeekSeeMore ? "" : "absolute bg-gradient-to-b from-white/10 to-white"
                ].join(" ")}>
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => setIsWeekSeeMore((previous) => !previous)}>
                  {isWeekSeeMore ? t("global.view-less-schedule") : t("global.view-full-schedule")}
                </button>
              </div>
            </div>
            <button
              type="button"
              disabled={isOrderButtonDisabled}
              className={[
                "button mt-5 w-full",
                isOrderButtonDisabled ? "button-disabled" : "button-primary"
              ].join(" ")}
              onClick={handleOrder}>
              Order
            </button>
          </div>
        </div>
      ) : null}
      {isSuccess ? (
        <div className="my-flex fixed inset-0 z-40 !items-start overflow-scroll bg-gray-900/50 py-10 px-5 backdrop-blur-md">
          <div className="card-white max-h-[40rem] w-full max-w-xl-2 overflow-x-hidden overflow-y-scroll p-5">
            <div className="my-flex mb-5">
              <button
                type="button"
                className="button button-white ml-auto p-3 text-gray-900"
                onClick={() => setIsSuccess(false)}>
                <XMarkIcon className="fill-none h-5 w-5 stroke-current" />
              </button>
            </div>
            <div className="my-flex mx-auto mb-10 max-w-xl flex-col">
              <div className="my-flex mb-5 h-20 !w-20 rounded-full bg-blue-700/10 text-blue-700">
                <CheckIcon className="fill-none h-10 w-10 stroke-current" />
              </div>
              <h3 className="heading-3 mb-3">{t("global.order-successfully-t")}</h3>
              <p className="body text-center">
                {t("global.order-successfully-p")}{" "}
                <Link
                  href={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/dashboard/conferences/student-index`}
                  className="text-blue-700">
                  {t("global.conferences")}
                </Link>{" "}
                {t("global.order-successfully-p2")}
              </p>
            </div>
          </div>
        </div>
      ) : null}
      {isError ? (
        <div className="my-flex fixed inset-0 z-40 !items-start overflow-scroll bg-gray-900/50 py-10 px-5 backdrop-blur-md">
          <div className="card-white max-h-[40rem] w-full max-w-xl-2 overflow-x-hidden overflow-y-scroll p-5">
            <div className="my-flex mb-5">
              <button
                type="button"
                className="button button-white ml-auto p-3 text-gray-900"
                onClick={() => setIsError(false)}>
                <XMarkIcon className="fill-none h-5 w-5 stroke-current" />
              </button>
            </div>
            <div className="my-flex mx-auto mb-10 max-w-xl flex-col">
              <div className="my-flex mb-5 h-20 !w-20 rounded-full bg-red-500/10 text-red-500">
                <ExclamationCircleIcon className="fill-none h-10 w-10 stroke-current" />
              </div>
              <h3 className="heading-3 mb-3">{t("global.order-error-t")}</h3>
              <p className="body text-center">{t("global.order-error-p")}</p>
            </div>
          </div>
        </div>
      ) : null}
    </Fragment>
  )
}
TutorList.defaultProps = {
  tutors: null
}
export default TutorList
