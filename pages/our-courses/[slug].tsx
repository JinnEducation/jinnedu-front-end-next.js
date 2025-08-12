// DONE REVIEWING: GITHUB COMMIT ♾️
import {HeartIcon, MinusIcon, PlusIcon, XMarkIcon} from "@heroicons/react/24/outline"
import {AcademicCapIcon, ChartBarIcon, ClockIcon, StarIcon} from "@heroicons/react/24/solid"
import Image from "next/image"
import Link from "next/link"
import {useRouter} from "next/router"
import {Fragment, useContext, useEffect, useState} from "react"
import {EmptyState, Spinner} from "../../components"
import {GroupClassItem} from "../../components/course"
import OurCourseItem from "../../components/course/item"
import Schedule, {ISchedule} from "../../components/schedule"
import useFetch from "../../hooks/use-fetch"
import {filterStringFromHTML} from "../../plugins"
import client from "../../plugins/client"
import {Auth} from "../../stores/auth"
import {Currency} from "../../stores/currency"
import {Language} from "../../stores/language"
import {
  IConstantAPI,
  IOrderAPI,
  IOurCourseAPI,
  IResponseAPI,
  IResponseSingleAPI,
  ITutorAPI
} from "../../types"

const OurCoursePage = function OurCoursePage() {
  const router = useRouter()
  // const id = Number(router.query.id)
  const {slug} = router.query
  const [id, setId] = useState<string | null>(null)

  const {langid, t} = useContext(Language)
  const auth = useContext(Auth)
  const {currency} = useContext(Currency)

  const [isFavorite, setIsFavorite] = useState<number>()

  console.log(langid)
  // const url = `/front/our-courses/${slug}`
  const url = `/front/our-courses/${slug}?language_id=${langid}`
  const {data: ourCourse} = useFetch<IResponseSingleAPI<IOurCourseAPI>>(url)
  const {data: levels} = useFetch<IResponseAPI<IConstantAPI>>("/front/constants/levels")

  const [tutor, setTutor] = useState<ITutorAPI | null>(null)
  const [lessons, setLessons] = useState<number>(3)
  const [level, setLevel] = useState<string | number>(1)

  const [week, setWeek] = useState<number>(0)
  const [orderSchedule, setOrderSchedule] = useState<ISchedule<string>>({})

  const [isOrdered, setIsOrdered] = useState<boolean>(false)
  const [isOpened, setIsOpened] = useState<boolean>(false)
  const [activeLesson, setActiveLesson] = useState<number>(1)
  const [isWeekSeeMore, setIsWeekSeeMore] = useState<boolean>(false)

  const isOrderButtonDisabled =
    tutor === null ||
    lessons <= 0 ||
    level === "default-value" ||
    Object.keys(orderSchedule).length !== lessons

  const ourCourseBasicDetails: any = []
  // ourCourse && ourCourse.result
  //   ? [
  //       {
  //         icon: <ChartBarIcon className="stroke-none h-5 w-5 fill-current" />,
  //         label: t("global.lessons-level"),
  //         value: `${ourCourse.result.levels[0].level.name} ${t("global.levels")}`
  //       },
  //       {
  //         icon: <AcademicCapIcon className="stroke-none h-5 w-5 fill-current" />,
  //         label: t("global.lessons-number"),
  //         value: `${ourCourse.result.lessons} ${t("global.lessons")}`
  //       },
  //       {
  //         icon: <ClockIcon className="stroke-none h-5 w-5 fill-current" />,
  //         label: t("global.lessons-length"),
  //         value: `${ourCourse.result.class_length} ${t("global.minutes")}`
  //       }
  //     ]
  //   : []

  const isOurCourseHasMoreData =
    ourCourse && ourCourse.result
      ? (ourCourse.result.langs[0].about &&
          filterStringFromHTML(ourCourse.result.langs[0].about).length !== 0) ||
        (ourCourse.result.langs[0].headline &&
          filterStringFromHTML(ourCourse.result.langs[0].headline).length !== 0) ||
        (ourCourse.result.langs[0].information &&
          filterStringFromHTML(ourCourse.result.langs[0].information).length !== 0)
      : false

  const handleOpenModal = function handleOpenModal(tutorIndex: ITutorAPI) {
    if (auth.ready)
      if (!auth.token)
        window.location.assign(
          [
            `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in`,
            ["back", window.location.pathname].join("=")
          ].join("?")
        )
      else {
        setTutor(tutorIndex)
        setWeek(0)
        setIsOpened(true)
      }
  }

  const handleOrder = function handleOrder() {
    const createSchedule = function createSchedule() {
      return Object.keys(orderSchedule).map((key) => ({date: orderSchedule[key]}))
    }

    if (tutor)
      client(
        [`/front/orders/our-course/${id}`, ["currency_id", currency?.id].join("=")].join("?"),
        {
          method: "POST",
          body: JSON.stringify({
            tutor_id: tutor.id,
            lessons: lessons,
            level_id: level,
            dates: createSchedule()
          })
        }
      )?.then((response) => {
        const path = [
          `/checkout/${response.result.id}`,
          ["price", Number(response.result.price)].join("=")
        ].join("?")

        router.push(path)
      })
  }
  const [isChangingFavorite, setIsChangingFavorite] = useState(true)
  useEffect(() => {
    if (ourCourse?.result) {
      setIsFavorite(ourCourse.result.is_favourite)
      setIsChangingFavorite(false)
    }
  }, [ourCourse])

  const handleAddToFavorites = () => {
    if (auth.token) {
      setIsChangingFavorite(true)
      client("/favorites/create", {
        method: "POST",
        body: JSON.stringify({ref_id: ourCourse.result.id, type: 2})
      })?.then((res) => {
        setIsFavorite(res.result.id)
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

  useEffect(() => {
    if (auth.ready && auth.token) {
      if (ourCourse && ourCourse.result) {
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
      }
    }
  }, [id, auth.ready, auth.token, ourCourse])
  // blog-container
  return ourCourse && ourCourse.result ? (
    <div className="bg-white p-5 lg:p-20">
      <div className="lg:my-flex-col mb-10 gap-5 xl:flex-row">
        <div className="flex-1">
          <div className="gap 4 item-center flex justify-between">
            <h1 className="heading-2 mb-5">
              {ourCourse.result.langs?.find((lang) => Number(lang?.language_id) === langid)?.title}
            </h1>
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
          <div className="blog-img-container max-w-6xl relative mx-auto mb-5 h-[300px] md:h-[500px] w-full overflow-hidden rounded-lg">
            <Image
              src={
                ourCourse.result?.image_info?.path
                  ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${ourCourse.result.image_info.path}`
                  : "/default-group-class.png"
              }
              alt="Course Image"
              fill
              style={{objectFit: "fill"}}
              quality={100}
              className="blog-img rounded-lg"
            />
          </div>

          {/* <ul className="my-flex-col gap-3">
            {ourCourseBasicDetails.map(({icon, label, value}) => (
              <li key={label} className="my-flex flex-wrap !justify-between gap-5">
                <div className="my-flex !w-max gap-2 text-gray-500">
                  {icon}
                  <h3 className="label-lg text-gray-500">{label}</h3>
                </div>
                <p className="label-lg font-semi-bold text-gray-900">{value}</p>
              </li>
            ))}
          </ul> */}
          {isOurCourseHasMoreData ? <hr className="my-5 border-gray-300" /> : null}

          {(
            ourCourse.result.langs?.find((lang) => Number(lang?.language_id) === langid)?.about ||
            ""
          ).length > 0 && (
            <div className="my-flex-col mb-3 gap-2">
              {/* <h3 className="heading-3 leading-none">{t("global.about")}</h3> */}
              <div
                dangerouslySetInnerHTML={{
                  __html:
                    ourCourse.result.langs.find((lang) => Number(lang?.language_id) === langid)
                      ?.about || ""
                }}
                className="body w-full bg-white p-3"
              />
            </div>
          )}
          {(
            ourCourse.result.langs?.find((lang) => Number(lang?.language_id) === langid)
              ?.headline || ""
          ).length > 0 && (
            <div className="my-flex-col mb-3 gap-2">
              <h3 className="heading-3 leading-none">{t("global.headline-class")}</h3>
              <div
                dangerouslySetInnerHTML={{
                  __html:
                    ourCourse.result.langs.find((lang) => Number(lang?.language_id) === langid)
                      ?.headline || ""
                }}
                className="body"
              />
            </div>
          )}
          {(
            ourCourse.result.langs?.find((lang) => Number(lang?.language_id) === langid)
              ?.information || ""
          ).length > 0 && (
            <div className="my-flex-col mb-3 gap-2">
              <h3 className="heading-3 leading-none">{t("global.information-class")}</h3>
              <div
                dangerouslySetInnerHTML={{
                  __html:
                    ourCourse.result.langs.find((lang) => Number(lang?.language_id) === langid)
                      ?.information || ""
                }}
                className="body"
              />
            </div>
          )}
          {ourCourse.result.suggestions.length !== 0 ? (
            <Fragment>
              <hr className="my-5 border-gray-300" />
              <h3 className="heading-3 mb-5 leading-none">{t("global.suggestions")}</h3>
              <div className="grid-3 w-full">
                {ourCourse?.result.suggestions
                  .splice(0, 3)
                  .map(
                    ({
                      id: suggestionsId,
                      image_info,
                      langs,
                      lessons: suggestionsLessons,
                      rating,
                      reviews
                    }) => {
                      return (
                        <OurCourseItem
                          key={suggestionsId}
                          id={suggestionsId}
                          image={
                            image_info?.path
                              ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${image_info.path}`
                              : "/default-group-class.png"
                          }
                          title={langs[0].title}
                          about={langs[0].about}
                          lessons={suggestionsLessons}
                          rating={rating}
                          reviews={reviews}
                        />
                      )
                    }
                  )}
              </div>
            </Fragment>
          ) : null}
          {ourCourse?.result?.group_classes?.length !== 0 ? (
            <Fragment>
              <hr className="my-5 border-gray-300" />
              <h3 className="heading-3 mb-5 leading-none">{t("global.related-group-classes")}</h3>
              <div className="grid-2 w-full">
                {ourCourse?.result?.group_classes?.map(
                  ({
                    id: groupClassId,
                    image_info,
                    langs,
                    classes,
                    price,
                    tutor: groupClassTutor,
                    dates,
                    rating,
                    reviews
                  }) => {
                    return (
                      <GroupClassItem
                        key={groupClassId}
                        id={groupClassId}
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
                        tutor={groupClassTutor}
                        dates={dates}
                        rating={rating}
                        reviews={reviews}
                      />
                    )
                  }
                )}
              </div>
            </Fragment>
          ) : (
            <div />
            // <EmptyState />
          )}
        </div>
        {/* <div className="sticky top-5 w-full basis-[28rem]">
          <div className="my-flex-col card-white gap-5 p-5">
            <h3 className="heading-3">{t("global.order-with-our-tutors")}</h3>
            <div className="my-flex-col gap-3">
              {ourCourse?.result?.tutors?.map(({tutor: tutorElement}) => (
                <div
                  key={tutorElement?.id}
                  className="my-flex card-white flex-wrap !justify-between gap-5">
                  <Link href={`/tutors/${tutorElement?.id}`} className="my-flex !w-max gap-2">
                    <Image
                      src={
                        tutorElement?.avatar
                          ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/${tutorElement?.avatar}`
                          : "/default-profile-avatar.png"
                      }
                      alt={`${tutorElement?.name} Tutor Image`}
                      fill
                      className="!static aspect-square !w-14 rounded-full border-2 border-gray-50 bg-white object-cover"
                    />
                    <div className="my-flex-col gap-1">
                      <h3 className="label-lg text-gray-900">{tutorElement?.name}</h3>
                      <div className="my-flex !w-max gap-1">
                        <StarIcon className="h-5 w-5 fill-yellow-500" />
                        <p className="label text-gray-500">
                          {ourCourse.result.rating || 0} ({ourCourse.result.reviews.length} Reviews)
                        </p>
                      </div>
                    </div>
                  </Link>
                  <button
                    type="button"
                    disabled={isOrdered}
                    className={isOrdered ? "button button-disabled" : "button button-primary"}
                    onClick={() => handleOpenModal(tutorElement)}>
                    {isOrdered ? "Ordered" : "Order"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div> */}
      </div>
      {isOpened ? (
        <div className="my-flex fixed inset-0 z-40 !items-start overflow-scroll bg-gray-900/50 py-10 px-5 backdrop-blur-md">
          <div className="card-white hide-scrollbar max-h-[40rem] w-full max-w-xl-2 overflow-x-hidden overflow-y-scroll p-5">
            <div className="my-flex mb-5 flex-wrap !justify-between gap-5">
              <h3 className="heading-3 capitalize">
                {t("global.order-with")} {tutor ? tutor.name : "Tutor"}
              </h3>
              <button
                type="button"
                className="button button-white p-3 text-gray-900"
                onClick={() => setIsOpened(false)}>
                <XMarkIcon className="fill-none h-5 w-5 stroke-current" />
              </button>
            </div>
            <div className="my-flex-col mb-5 gap-3">
              <label
                htmlFor="our-course-lessons-number"
                className="label inline-block text-gray-500">
                Lessons
              </label>
              <div className="my-flex flex-wrap !justify-start gap-5">
                <button
                  type="button"
                  disabled={lessons === 1}
                  className={[
                    "button label p-3",
                    lessons === 1
                      ? "button-disabled"
                      : "button-white hover:button-primary text-gray-900"
                  ].join(" ")}
                  onClick={() => setLessons((previous) => previous - 1)}>
                  <MinusIcon className="h-4 w-4 stroke-current" />
                </button>
                <p className="label">{lessons}</p>
                <button
                  type="button"
                  className="button label button-white hover:button-primary p-3 text-gray-900"
                  onClick={() => setLessons((previous) => previous + 1)}>
                  <PlusIcon className="h-4 w-4 stroke-current" />
                </button>
              </div>
            </div>
            <div className="my-flex-col mb-5 gap-3">
              <label htmlFor="our-course-level" className="label inline-block text-gray-500">
                Level
              </label>
              <select
                id="our-course-level"
                value={level}
                defaultValue="default-value"
                className="input h-[3.125rem]"
                onChange={(event) => setLevel(event.currentTarget.value)}>
                <option value="default-value">Level</option>
                {levels
                  ? // eslint-disable-next-line no-shadow
                    levels.result.data.map(({id, name}) => (
                      <option key={id} value={id}>
                        {name}
                      </option>
                    ))
                  : null}
              </select>
            </div>
            <div className="my-flex-col mb-5 gap-5">
              <div className="my-flex-col">
                <label
                  htmlFor="our-course-schedule"
                  className="label mb-3 inline-block text-gray-500">
                  Schedule Dates
                </label>
                <ul className="my-flex hide-scrollbar flex-nowrap !justify-start gap-2 overflow-scroll">
                  {Array.from({length: lessons}, (_, index) => index + 1).map((lesson) => (
                    <li key={lesson}>
                      <button
                        type="button"
                        className={[
                          "button w-full shrink-0 whitespace-nowrap",
                          lesson === activeLesson ? "button-primary" : "button-white text-gray-900"
                        ].join(" ")}
                        onClick={() => setActiveLesson(lesson)}>
                        Lesson No. {lesson}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div
                className={[
                  "my-flex-col hide-scrollbar relative gap-3 overflow-scroll",
                  isWeekSeeMore ? "max-h-full" : "max-h-[35rem]"
                ].join(" ")}>
                {Array.from({length: lessons}, (_, index) => index + 1).map((lesson) =>
                  tutor ? (
                    <Schedule
                      isScroll={false}
                      key={lesson}
                      label={lesson}
                      active={lesson === activeLesson}
                      week={week}
                      setWeek={setWeek}
                      tutor={{id: tutor.id, dates: null}}
                      orderSchedule={orderSchedule}
                      setOrderSchedule={setOrderSchedule}
                    />
                  ) : null
                )}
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
    </div>
  ) : (
    <Spinner />
  )
}

export default OurCoursePage
