// DONE REVIEWING: GITHUB COMMIT ♾️
import {
  AcademicCapIcon,
  ChartBarIcon,
  ChatBubbleLeftEllipsisIcon,
  ClockIcon,
  StarIcon,
  UserGroupIcon
} from "@heroicons/react/24/solid"
import Image from "next/image"
import Link from "next/link"
import {useRouter} from "next/router"
import {Fragment, useContext, useEffect, useState} from "react"
import {HeartIcon} from "@heroicons/react/24/outline"
import {Spinner} from "../../components"
import {GroupClassItem} from "../../components/course"
import ReviewsList from "../../components/review"
import useFetch from "../../hooks/use-fetch"
import {days, filterStringFromHTML} from "../../plugins"
import client from "../../plugins/client"
import {Auth} from "../../stores/auth"
import {Currency} from "../../stores/currency"
import {Language} from "../../stores/language"
import {IGroupClassAPI, IOrderAPI, IResponseSingleAPI, ITutorAPI} from "../../types"
import {UserTypes} from "../../enums"

const GroupClassPage = function GroupClassPage() {
  const router = useRouter()
  // const id = Number(router.query.id)
  const {slug} = router.query
  const [id, setId] = useState<string | null>(null)

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-") // Replace non-alphanumeric characters with hyphens
      .replace(/(^-|-$)+/g, "") // Remove leading/trailing hyphens
  }

  const formatDateReadable = (dateString) => {
    const date = new Date(dateString)

    return date
      .toLocaleString("en-US", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        // second: "2-digit",
        hour12: true // Ensures 12-hour format with AM/PM
      })
      .replace(",", "") // Remove comma for clean format
  }
  const {langid, t} = useContext(Language)
  const auth = useContext(Auth)

  const {currency, exchange, balance} = useContext(Currency)

  const url = `/front/group-classes/${slug}`
  const {data: groupClass} = useFetch<IResponseSingleAPI<IGroupClassAPI>>(url)
  const tutorUrl = groupClass?.result?.tutor?.id
    ? `/front/tutors/show/${groupClass?.result?.tutor?.id}`
    : ""
  const {data: tutor} = useFetch<{result: ITutorAPI}>(tutorUrl)
  const [isOrdered, setIsOrdered] = useState<boolean>(false)
  const hasExam = groupClass?.result?.hasExam

  useEffect(() => {
    if (groupClass?.result?.is_ordered === 1) {
      setIsOrdered(true)
    } else {
      setIsOrdered(false)
    }
  }, [groupClass])

  const [isFavorite, setIsFavorite] = useState<number>()
  const [isChangingFavorite, setIsChangingFavorite] = useState(true)

  const groupClassBasicData =
    groupClass && groupClass.result
      ? [
          {
            icon: <ChartBarIcon className="stroke-none h-5 w-5 fill-current" />,
            label: t("global.classes-level"),
            value: `${groupClass.result.level.name} ${t("global.levels")}`
          },
          {
            icon: <UserGroupIcon className="stroke-none h-5 w-5 fill-current" />,
            label: t("global.classes-minimum-size"),
            value: `${groupClass.result.min_size} ${t("global.students")}`
          },
          {
            icon: <AcademicCapIcon className="stroke-none h-5 w-5 fill-current" />,
            label: t("global.classes-number"),
            value: `${groupClass.result.classes} ${t("global.classes")}`
          },
          {
            icon: <ClockIcon className="stroke-none h-5 w-5 fill-current" />,
            label: t("global.classes-number"),
            value: `${groupClass.result.class_length} ${t("global.minutes")}`
          }
        ]
      : []

  const isGroupClassHasMoreData =
    groupClass && groupClass.result
      ? (groupClass.result.langs[0].about &&
          filterStringFromHTML(groupClass.result.langs[0].about).length !== 0) ||
        (groupClass.result.langs[0].headline &&
          filterStringFromHTML(groupClass.result.langs[0].headline).length !== 0) ||
        (groupClass.result.langs[0].information &&
          filterStringFromHTML(groupClass.result.langs[0].information).length !== 0)
      : false

  useEffect(() => {
    if (auth.ready && auth.token) {
      if (groupClass && groupClass.result) {
        const fetchOrders = async function fetchOrders() {
          const response = await client("/orders/my-index")
          if (response.result.data && response.result.data.length !== 0) {
            const cb = (element: IOrderAPI) => element.ref_id === id
            const orders = response.result.data.filter(cb)
            if (orders.length !== 0) setIsOrdered(true)
            else setIsOrdered(false)
          }
        }

        fetchOrders()
        setIsFavorite(groupClass.result.is_favourite)
        setIsChangingFavorite(false)
      }
    }
  }, [id, auth.ready, auth.token, groupClass])

  const handleMessage = function handleMessage(tutorId: number) {
    if (auth.ready)
      if (!auth.token)
        window.location.assign(
          [
            `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in`,
            ["back", window.location.pathname].join("=")
          ].join("?")
        )
      else {
        window.location.assign(
          [
            `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/dashboard/chats/private-chat`,
            ["id", tutorId].join("=")
          ].join("?")
        )
      }
  }

  const handleOrderGroupClass = async function handleOrderGroupClass() {
    if (auth.ready) {
      if (!auth.token)
        window.location.assign(
          [
            `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in`,
            ["back", window.location.pathname].join("=")
          ].join("?")
        )
      else {
        client(
          [
            `/front/orders/group-class/${groupClass.result.id}`,
            ["currency_id", currency?.id].join("=")
          ].join("?"),
          {method: "POST"}
        )?.then((response) => {
          const path = [
            `/checkout/${response.result.id}`,
            ["price", Number(response.result.price)].join("=")
          ].join("?")

          router.push(path)
        })
      }
    }
  }

  const handleGroupClassExam = function handleGroupClassExam() {
    if (auth.ready) {
      if (!auth.token)
        window.location.assign(
          [
            `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in`,
            ["back", window.location.pathname].join("=")
          ].join("?")
        )
      else router.push(`/group-classes/${groupClass.result.id}/exam`)
    }
  }

  const handleAddToFavorites = () => {
    if (auth.token) {
      setIsChangingFavorite(true)
      client("/favorites/create", {
        method: "POST",
        body: JSON.stringify({ref_id: groupClass.result.id, type: 3})
      })?.then((res) => {
        setIsFavorite(res.result.id)
        setIsChangingFavorite(false)
      })
    } else {
      window.location.assign(
        [
          `https://jinntest.jinnedu.com/auth/sign-in`,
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
          `https://jinntest.jinnedu.com/auth/sign-in`,
          ["back", window.location.pathname].join("=")
        ].join("?")
      )
    }
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0) // Reset to midnight to only compare dates

  const firstClassDate =
    groupClass?.result?.dates?.length > 0 ? new Date(groupClass.result.dates[0].class_date) : null

  const firstClassDateUTC = firstClassDate
    ? new Date(firstClassDate.toISOString().split("T")[0])
    : null

  const isFutureClass = firstClassDateUTC && firstClassDateUTC > today

  return groupClass && groupClass.result ? (
    <div className="my-container">
      <div className="my-flex-col mb-10 items-start gap-5 xl:flex-row">
        <div className="flex-1">
          <div className="gap 4 item-center flex justify-between">
            <h1 className="heading-2 mb-5">{groupClass.result.langs[0].title}</h1>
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
                className={`h-9 w-9 stroke-transparent ${isFavorite ? "" : "fill-gray-500/50"}`}
                fill={isFavorite ? "#ef4444" : ""}
              />
            </button>
          </div>
          <div className="flex flex-wrap justify-between gap-3">
            <Link
              // href={`/tutors/${groupClass.result?.tutor?.id}`}
              href={`/tutors/${generateSlug(groupClass.result?.tutor?.name)}`}
              onClick={(e) => {
                e.preventDefault() // Prevent Next.js client-side navigation
                localStorage.setItem("tutorId", groupClass.result?.tutor?.id)
                window.location.href = `/tutors/${generateSlug(groupClass.result?.tutor?.name)}` // Force reload
              }}
              className="my-flex mb-5 !w-max gap-2">
              <Image
                src={
                  groupClass.result?.tutor?.avatar
                    ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${groupClass.result?.tutor?.avatar}`
                    : "/default-profile-avatar.png"
                }
                alt={`${groupClass.result?.tutor?.name} Tutor Image`}
                fill
                className="!static aspect-square !w-14 rounded-full border-2 border-gray-50 bg-white object-cover"
              />
              <div className="my-flex-col gap-1">
                <h3 className="label-lg text-gray-900">{groupClass.result?.tutor?.name}</h3>
                <div className="my-flex !w-max gap-1">
                  <StarIcon className="h-5 w-5 fill-yellow-500" />
                  <p className="label text-gray-500">
                    {parseFloat(tutor?.result?.rating || "0")} ({tutor?.result?.reviews?.length}{" "}
                    Reviews)
                  </p>
                </div>
              </div>
            </Link>
            <div>
              {(!isOrdered || auth?.user?.type === UserTypes.Student || !auth?.user)  && hasExam ? (
                <button
                  type="button"
                  className="button button-lg button-primary"
                  onClick={handleGroupClassExam}>
                  Take Exam
                </button>
              ) : null}
            </div>
          </div>
          <Image
            src={
              groupClass.result.image_info?.path
                ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${groupClass.result.image_info.path}`
                : "/default-group-class.png"
            }
            alt="Group Class Image"
            fill
            className="!static mb-5 aspect-video rounded-base object-cover"
          />
          <ul className="my-flex-col items-start gap-3">
            {groupClassBasicData.map(({icon, label, value}) => (
              <li className="my-flex !w-fit flex-wrap gap-5">
                <div className="my-flex mr-auto !w-max gap-2 text-gray-500">
                  {icon}
                  <h3 className="label-lg text-gray-500">{label}</h3>
                </div>
                <p className="label-lg font-semi-bold text-gray-900">{value}</p>
              </li>
            ))}
          </ul>
          {isGroupClassHasMoreData ? <hr className="my-5 border-gray-300" /> : null}
          {(
            groupClass.result.langs?.find((lang) => Number(lang?.language_id) === langid)?.about ||
            ""
          ).length > 0 && (
            <div className="my-flex-col mb-3 gap-2">
              <h3 className="heading-3 leading-none">{t("global.about-class")}</h3>
              <div
                dangerouslySetInnerHTML={{
                  __html:
                    groupClass.result.langs.find((lang) => Number(lang?.language_id) === langid)
                      ?.about || ""
                }}
                className="body"
                style={{width: "100%"}}
              />
            </div>
          )}
          {(
            groupClass.result.langs?.find((lang) => Number(lang?.language_id) === langid)
              ?.headline || ""
          ).length > 0 && (
            <div className="my-flex-col mb-3 gap-2">
              <h3 className="heading-3 leading-none">{t("global.headline-class")}</h3>
              <div
                dangerouslySetInnerHTML={{
                  __html:
                    groupClass.result.langs.find((lang) => Number(lang?.language_id) === langid)
                      ?.headline || ""
                }}
                className="body"
                style={{width: "100%"}}
              />
            </div>
          )}
          {(
            groupClass.result.langs?.find((lang) => Number(lang?.language_id) === langid)
              ?.information || ""
          ).length > 0 && (
            <div className="my-flex-col mb-3 gap-2">
              <h3 className="heading-3 leading-none">{t("global.information-class")}</h3>
              <div
                dangerouslySetInnerHTML={{
                  __html:
                    groupClass.result.langs.find((lang) => Number(lang?.language_id) === langid)
                      ?.information || ""
                }}
                className="body"
                style={{width: "100%"}}
              />
            </div>
          )}
          {groupClass.result.reviews.length !== 0 ? <hr className="my-5 border-gray-300" /> : null}
          <div className="my-flex-col items-start gap-5">
            {groupClass.result.reviews.length !== 0 ? (
              <Fragment>
                <h3 className="heading-3 leading-none">{t("global.class-reviews")}</h3>
                <ReviewsList reviews={groupClass.result.reviews} />
              </Fragment>
            ) : null}
          </div>
          {groupClass.result?.tutor ? <hr className="my-5 border-gray-300" /> : null}
          {tutor ? (
            <div className="my-flex-col">
              <h3 className="heading-3 mb-5 leading-none">{t("global.tutor-about")}</h3>
              <Link
                href={`/tutors/${tutor?.result?.id}`}
                className="my-flex-col mb-5 gap-5 md:flex-row md:!items-center">
                <Image
                  src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${tutor?.result?.avatar}`}
                  alt={tutor?.result?.about?.first_name || "result Image"}
                  fill
                  className="!w-100 !static aspect-square max-w-[10rem] shrink-0 rounded-base object-cover"
                />
                <div>
                  <h2 className="heading-2 mb-1">
                    {tutor?.result?.about?.first_name} {tutor?.result?.about?.last_name}
                  </h2>
                  <p className="label label-uppercase mb-3 font-semi-bold text-blue-700">
                    {exchange ? tutor?.result?.hourlyPrices?.[0]?.price * exchange : null}{" "}
                    {currency?.name?.toUpperCase()}
                  </p>
                  <div className="my-flex-col !w-max gap-1">
                    <div className="my-flex !w-max gap-2">
                      <ChatBubbleLeftEllipsisIcon className="stroke-none h-5 w-5 fill-gray-500/50" />
                      <p className="label capitalize">
                        {t("global.speaks")} {tutor?.result?.about?.language?.name}{" "}
                        {t("global.language")}
                      </p>
                    </div>
                    <div className="my-flex !w-max gap-2">
                      <AcademicCapIcon className="stroke-none h-5 w-5 fill-gray-500/50" />
                      <p className="label capitalize">
                        {t("global.teaches")} {tutor?.result?.about?.subject?.name}{" "}
                        {t("global.subject")}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
              <p className="body-sm mb-5">{tutor?.result?.descriptions?.headline}</p>
              {tutor?.result?.video ? (
                <video controls muted className="mb-3 w-full rounded-base">
                  <source
                    src={
                      tutor?.result?.video?.video_path
                        ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${tutor?.result?.video?.video_path}`
                        : "/default-profile-avatar.png"
                    }
                    type="video/mp4"
                  />
                </video>
              ) : null}
              {!auth?.user || auth?.user?.type === UserTypes.Student ? (
                <button
                  type="button"
                  className="button button-primary w-full text-center"
                  onClick={() => handleMessage(tutor?.result.id)}>
                  {t("global.massage-tutor")}
                </button>
              ) : null}
            </div>
          ) : null}
          <hr className="my-5 border-gray-300" />
          <div className="group-class-dates-mobile sticky top-5 w-full basis-[28rem]">
            <div className="my-flex-col card-white gap-5 p-5">
              <div className="my-flex flex-wrap gap-3">
                <h3 className="heading-2">
                  {currency?.name.toUpperCase()}{" "}
                  {exchange ? (groupClass.result.price * exchange).toFixed(2) : null}
                </h3>
                {groupClass.result?.is_ordered !== 1 && groupClass.result?.is_out_dated !== 1 &&
                  (!auth?.user || auth.user.type === UserTypes.Student) &&
                  groupClass.result.price * exchange <= balance.balance * exchange && (
                    <button
                      type="button"
                      disabled={isOrdered}
                      className={isOrdered ? "button button-disabled" : "button button-primary"}
                      onClick={handleOrderGroupClass}>
                      {isOrdered ? "Ordered" : "Order"}
                    </button>
                  )}
              </div>
              <div className="my-flex-col gap-2">
                <p>
                  {t("global.group-class-start-month")} :{" "}
                  {groupClass.result.start_month ?? "not yet"}
                </p>
              </div>
              <div className="my-flex-col gap-2">
                {
                  // eslint-disable-next-line no-shadow
                  groupClass.result.dates.map(({id, class_date}) => (
                    <div key={id} className="my-flex-col card-gray-50 gap-2">
                      <div className="my-flex-col gap-2">
                        <h3 className="label-lg font-semi-bold text-gray-900">
                          {formatDateReadable(class_date)}
                        </h3>
                        <p className="label label-uppercase text-gray-500">
                          {days[new Date(class_date).getDay()]}
                        </p>
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
          <hr className="my-5 border-gray-300" />

          <h3 className="heading-3 mb-5 leading-none">Suggestions</h3>
          {groupClass.result.suggestions.length !== 0 ? (
            <div className="grid-3 w-full">
              {groupClass.result.suggestions
                .slice(0, 3)
                .map(
                  ({
                    id: suggestionsId,
                    image_info,
                    langs,
                    classes,
                    price,
                    tutor: suggestionsTutor,
                    dates,
                    rating,
                    reviews,
                    slug
                  }) => {
                    return (
                      <GroupClassItem
                        key={suggestionsId}
                        id={suggestionsId}
                        image={
                          image_info?.path
                            ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${image_info.path}`
                            : "/default-group-class.png"
                        }
                        title={
                          langs.find((lang) => Number(lang.language_id) === langid)?.title || ""
                        }
                        classes={classes}
                        price={price}
                        tutor={suggestionsTutor}
                        dates={dates}
                        rating={rating}
                        reviews={reviews}
                        groupClassSlug={slug}
                      />
                    )
                  }
                )}
            </div>
          ) : (
            <div />
            // <EmptyState />
          )}
        </div>
        <div className="group-class-dates-web sticky top-5 w-full basis-[28rem]">
          <div className="my-flex-col card-white gap-5 p-5">
            <div className="my-flex flex-wrap gap-3">
              <h3 className="heading-2">
                {currency?.name.toUpperCase()}{" "}
                {exchange ? (groupClass.result.price * exchange).toFixed(2) : null}
              </h3>
              {/* check if group class is future group class and user type is student and ordered or not */}
              {groupClass.result?.is_ordered !== 1 && groupClass.result?.is_out_dated !== 1 &&
              (!auth?.user || auth?.user?.type === UserTypes.Student) ? (
                groupClass.result.price * exchange <= balance.balance * exchange ? (
                  <button
                    type="button"
                    disabled={isOrdered}
                    className={isOrdered ? "button button-disabled" : "button button-primary"}
                    onClick={handleOrderGroupClass}>
                    {isOrdered ? "Ordered" : "Order"}
                  </button>
                ) : null
              ) : null}
            </div>
            <div className="my-flex-col gap-2">
              <p>
                {t("global.group-class-start-month")} : {groupClass.result.start_month ?? "not yet"}
              </p>
            </div>
            <div className="my-flex-col gap-2">
              {
                // eslint-disable-next-line no-shadow
                groupClass.result.dates.map(({id, class_date}) => (
                  <div key={id} className="my-flex-col card-gray-50 gap-2">
                    <div className="my-flex-col gap-2">
                      <h3 className="label-lg font-semi-bold text-gray-900">
                        {formatDateReadable(class_date)}
                      </h3>
                      <p className="label label-uppercase text-gray-500">
                        {days[new Date(class_date).getDay()]}
                      </p>
                    </div>
                  </div>
                ))
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <Spinner />
  )
}

export default GroupClassPage
