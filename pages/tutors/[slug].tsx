// DONE REVIEWING: GITHUB COMMIT ♾️
import {ExclamationCircleIcon, HeartIcon, XMarkIcon} from "@heroicons/react/24/outline"
import {AcademicCapIcon, ChatBubbleLeftEllipsisIcon} from "@heroicons/react/24/solid"
import Image from "next/image"
import {useRouter} from "next/router"
import {Fragment, useContext, useState, useEffect} from "react"
import {Section, Spinner, State, Suggestion} from "../../components"
import ReviewsList from "../../components/review"
import Schedule, {ISchedule} from "../../components/schedule"
import useFetch from "../../hooks/use-fetch"
import client from "../../plugins/client"
import {Auth} from "../../stores/auth"
import {Currency} from "../../stores/currency"
import {Language} from "../../stores/language"
import {ITutorAPI} from "../../types"
import {UserTypes} from "../../enums"

const TutorPage = function TutorPage() {
  const router = useRouter()
  const {slug} = router.query
  const [id, setId] = useState<string | null>(null)

  useEffect(() => {
    const storedId = localStorage.getItem("tutorId")
    console.log(auth.token, auth, UserTypes.Student)
    if (storedId) {
      setId(storedId)
    } else {
      console.error("ID not found")
    }
  }, [])
  const {t} = useContext(Language)
  const auth = useContext(Auth)
  const {currency, exchange} = useContext(Currency)

  const url = id ? `/front/tutors/show/${id}` : ``
  const {data, error} = useFetch<{result: ITutorAPI}>(url)

  const [week, setWeek] = useState<number>(0)
  const [orderSchedule, setOrderSchedule] = useState<ISchedule<string>>({})
  const isOrderButtonDisabled = id === undefined || Object.keys(orderSchedule).length !== 1
  const [isError, setIsError] = useState<boolean>(false)
  const [isShowMore, setIsShowMore] = useState<boolean>(false)
  const [isWeekSeeMore, setIsWeekSeeMore] = useState<boolean>(false)
  const [isFavorite, setIsFavorite] = useState<number>()
  const [isChangingFavorite, setIsChangingFavorite] = useState(true)

  const [activeTutorId, setActiveTutorId] = useState<number | null>(null)

  const handleTutorClick = (id: number) => {
    setActiveTutorId(id) // Set the clicked tutor as active
  }

  const navigation = [
    {label: t("global.about"), href: "#about"},
    {label: t("global.schedule"), href: "#schedule"},
    {label: `${t("global.reviews")} (${data?.result?.reviews?.length})`, href: "#reviews"}
  ]

  const contents = data
    ? [
        {label: t("global.headline"), content: data?.result?.descriptions?.headline},
        {label: t("global.interests"), content: data?.result?.descriptions?.interests},
        {label: t("global.motivation"), content: data?.result?.descriptions?.motivation},
        {label: t("global.specialization"), content: data?.result?.descriptions?.specialization},
        {label: t("global.experience"), content: data?.result?.descriptions?.experience},
        {label: t("global.methodology"), content: data?.result?.descriptions?.methodology}
      ]
    : []

  const handleOrder = function handleOrder() {
    if (auth.ready)
      if (!auth.token)
        window.location.assign(
          [
            `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in`,
            ["back", window.location.pathname].join("=")
          ].join("?")
        )
      else {
        client(`/front/orders/private-lesson/${id}`, {
          method: "POST",
          body: JSON.stringify(orderSchedule)
        })
          ?.then((response) => {
            const path = [
              `/checkout/${response.result?.id}`,
              ["price", Number(response.result?.price)].join("=")
            ].join("?")

            router.push(path)
          })
          .catch(() => setIsError(true))
      }
  }

  useEffect(() => {
    if (data?.result) {
      setIsFavorite(data?.result?.is_favourite)
      setIsChangingFavorite(false)
      console.log(router.query)
    }
  }, [data?.result])

  const handleAddToFavorites = () => {
    if (auth.token) {
      setIsChangingFavorite(true)
      client("/favorites/create", {
        method: "POST",
        body: JSON.stringify({ref_id: id, type: 1})
      })?.then((res) => {
        setIsFavorite(res.result?.id)
        setIsChangingFavorite(false)
      })
    } else {
      window.location.assign(
        [
          `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in`,
          ["back", window.location.pathname].join("=")
        ].join("?")
      )
    }
  }
  const handleDeleteToFavorites = () => {
    if (auth.token && isFavorite) {
      setIsChangingFavorite(true)
      client(`/favorites/delete/${isFavorite}`, {
        method: "DELETE"
      })?.then(() => {
        setIsFavorite(0)
        setIsChangingFavorite(false)
      })
    } else {
      window.location.assign(
        [
          `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in`,
          ["back", window.location.pathname].join("=")
        ].join("?")
      )
    }
  }

  return (
    <div className="my-container">
      {data ? (
        <div className="my-flex-col items-start gap-5 xl:flex-row">
          <div className="w-full flex-1">
            <div className="my-flex-col card-white mb-5  gap-5 rounded-base md:flex-row">
              <Image
                src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${data?.result?.avatar}`}
                alt={data?.result?.about.first_name || "User Image"}
                fill
                className="!static aspect-square w-full max-w-[12rem] shrink-0 rounded-base object-cover"
              />

              <div className="flex-1">
                <div className="flex w-full items-center justify-between gap-2 pr-4">
                  <h2 className="heading-2 mb-1">
                    {data?.result?.about.first_name} {data?.result?.about.last_name}
                  </h2>
                  {auth?.user?.type === UserTypes.Student ? (
                    <button
                      type="button"
                      disabled={isChangingFavorite}
                      onClick={() => {
                        if (isFavorite) {
                          handleDeleteToFavorites()
                        } else {
                          handleAddToFavorites()
                        }
                      }}>
                      <HeartIcon
                        strokeWidth={1.5}
                        className={`h-9 w-9 stroke-transparent ${
                          isFavorite ? "" : "fill-gray-500/50"
                        }`}
                        fill={isFavorite ? "#ef4444" : ""}
                      />
                    </button>
                  ) : null}
                </div>
                <p className="body-sm mb-3 line-clamp-2">{data?.result?.descriptions?.headline}</p>
                <div className="my-flex-col !w-max gap-1">
                  <div className="my-flex !w-max gap-2">
                    <ChatBubbleLeftEllipsisIcon className="stroke-none h-5 w-5 fill-gray-500/50" />
                    <p className="label capitalize">
                      {t("global.speaks")} {data?.result?.about?.language?.name}{" "}
                      {t("global.language")}
                    </p>
                  </div>
                  <div className="my-flex !w-max gap-2">
                    <AcademicCapIcon className="stroke-none h-5 w-5 fill-gray-500/50" />
                    <p className="label capitalize">
                      {t("global.teaches")} {data?.result?.about?.subject?.name}{" "}
                      {t("global.subject")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <ul
              className="my-flex card-white sticky top-5 z-20 mb-5 flex-wrap !justify-start gap-3 shadow-md"
              style={{
                listStyle: "none",
                padding: "20px",
                margin: "0px",
                marginBlock: "20px"
              }}>
              {navigation.map(({label, href}) => (
                <li key={label}>
                  <a href={href} className="button button-white inline-block text-gray-900">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div id="about" className="card-white mb-5">
              <div className="my-flex-col gap-5">
                <h2 className="heading-3">{t("global.about-tutor")}</h2>
                <div className="my-flex-col gap-3">
                  {contents
                    .slice(0, isShowMore ? contents.length - 1 : 1)
                    .map(({label, content}) => (
                      <div className="my-flex-col gap-1" key={label}>
                        <h3 className="label text-gray-900">{label}</h3>
                        <p className={["body-sm", isShowMore ? "" : "line-clamp-5"].join(" ")}>
                          {content}
                        </p>
                      </div>
                    ))}
                  <button
                    type="button"
                    className="button button-link"
                    onClick={() => setIsShowMore((previous) => !previous)}>
                    {isShowMore ? t("global.show-less") : t("global.show-more")}
                  </button>
                </div>
              </div>
            </div>
            <div id="schedule" className="card-white mb-5">
              <div className="my-flex-col gap-5">
                <h2 className="heading-3">{t("global.tutor-schedule")}</h2>
                <div
                  className={[
                    "my-flex-col hide-scrollbar relative gap-3 overflow-scroll",
                    isWeekSeeMore ? "max-h-full" : "max-h-[35rem]"
                  ].join(" ")}>
                  <Schedule
                    isScroll={false}
                    active
                    label="date"
                    week={week}
                    setWeek={setWeek}
                    tutor={{id: data?.result?.id, dates: null}}
                    orderSchedule={orderSchedule}
                    setOrderSchedule={setOrderSchedule}
                  />
                  <div
                    className={[
                      "my-flex bottom-0 left-0 right-0 py-10 px-5",
                      isWeekSeeMore ? "" : "absolute bg-gradient-to-b from-white/10 to-white"
                    ].join(" ")}>
                    <button
                      type="button"
                      className="button button-primary"
                      onClick={() => setIsWeekSeeMore((previous) => !previous)}>
                      {isWeekSeeMore
                        ? t("global.view-less-schedule")
                        : t("global.view-full-schedule")}
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {data?.result?.reviews.length !== 0 ? (
              <div id="reviews" className="card-white mb-5">
                <div className="my-flex-col gap-5">
                  <h2 className="heading-3">{t("global.tutor-reviews")}</h2>
                  <ReviewsList reviews={data?.result?.reviews || []} />
                </div>
              </div>
            ) : null}
            <div className="tutor-price-mobile card-white sticky top-5 w-full basis-[24rem]">
              <div style={{display: "flex", justifyContent: "center", marginBottom: "10px"}}>
                <span
                  className="leading-none"
                  style={{
                    fontSize: "1.250rem",
                    fontWeight: "600",
                    lineHeight: "1",
                    color: "rgb(17 24 39 / var(--tw-text-opacity))"
                  }}>
                  <span
                    className="text-blue-700"
                    style={{
                      fontSize: "2.125rem"
                    }}>
                    {Number(exchange ? data?.result?.hourlyPrices[0]?.price * exchange : null)}
                  </span>{" "}
                  {currency?.name.toUpperCase()}
                </span>
              </div>
              {data?.result?.video ? (
                <video controls muted className="mb-3 w-full rounded-base">
                  <source
                    src={
                      data?.result?.video.video_path
                        ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${data?.result?.video.video_path}`
                        : "/default-profile-avatar.png"
                    }
                    type="video/mp4"
                  />
                </video>
              ) : null}
              <button
                type="button"
                disabled={isOrderButtonDisabled}
                className={[
                  "button w-full",
                  isOrderButtonDisabled ? "button-disabled" : "button-primary"
                ].join(" ")}
                onClick={handleOrder}>
                {t("global.order-private-lesson")}
              </button>
            </div>
            {data?.result?.suggestions.length !== 0 ? (
              <div id="reviews" className="card-white mb-5">
                <div className="my-flex-col gap-5">
                  <h2 className="heading-3">{t("global.tutor-suggestions")}</h2>
                  <Suggestion.SuggestionTutorList
                    small={false}
                    tutors={data?.result?.suggestions}
                    doFilter={false}
                  />
                </div>
              </div>
            ) : null}
          </div>
          <div className="tutor-price-web card-white sticky top-5 w-full basis-[24rem]">
            <div style={{display: "flex", justifyContent: "center", marginBottom: "10px"}}>
              <span
                className="leading-none"
                style={{
                  fontSize: "1.250rem",
                  fontWeight: "600",
                  lineHeight: "1",
                  color: "rgb(17 24 39 / var(--tw-text-opacity))"
                }}>
                <span
                  className="text-blue-700"
                  style={{
                    fontSize: "2.125rem"
                  }}>
                  {Number(exchange ? data?.result?.hourlyPrices[0]?.price * exchange : null)}
                </span>{" "}
                {currency?.name.toUpperCase()}
              </span>
            </div>
            {data?.result?.video ? (
              <video controls muted className="mb-3 w-full rounded-base">
                <source
                  src={
                    data?.result?.video.video_path
                      ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${data?.result?.video.video_path}`
                      : "/default-profile-avatar.png"
                  }
                  type="video/mp4"
                />
              </video>
            ) : null}
            <button
              type="button"
              disabled={isOrderButtonDisabled}
              className={[
                "button w-full",
                isOrderButtonDisabled ? "button-disabled" : "button-primary"
              ].join(" ")}
              onClick={handleOrder}>
              {t("global.order-private-lesson")}
            </button>
          </div>
        </div>
      ) : error ? (
        <Section>
          <State
            image="/fail.png"
            title={t("global.error-access-tutor") || ""}
            description={<Fragment>{t("global.error-access-tutor-p") || ""}.</Fragment>}
          />
        </Section>
      ) : (
        <Spinner />
      )}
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
              <h3 className="heading-3 mb-3">{t("global.ordering-failed")}</h3>
              <p className="body text-center">{t("global.ordering-failed-p")}</p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default TutorPage
