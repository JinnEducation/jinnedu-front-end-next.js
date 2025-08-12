// DONE REVIEWING: GITHUB COMMIT ♾️
import {BanknotesIcon, CalendarIcon, MagnifyingGlassIcon} from "@heroicons/react/24/outline"
import Image from "next/image"
import Link from "next/link"
import {Fragment, useContext, useEffect, useState} from "react"
import {t} from "i18next"
import {
  Category,
  Course,
  Event,
  Header,
  HeaderFilter,
  Section,
  Tutor,
  TutorHome,
  Package
} from "../components"
import useFetch from "../hooks/use-fetch"
import {filterStringFromHTML} from "../plugins"
import {Auth} from "../stores/auth"
import {Language} from "../stores/language"
import {IContentAPI, IResponseAPI} from "../types"

const features = [
  {
    name: "find-new-students",
    icon: <MagnifyingGlassIcon className="h-5 w-5 stroke-2" />,
    color: "rgba(255, 193, 82, 1)"
  },
  {
    name: "grow-your-business",
    icon: <CalendarIcon className="h-5 w-5 stroke-2" />,
    color: "rgba(244, 157, 168, 1)"
  },
  {
    name: "get-paid-securely",
    icon: <BanknotesIcon className="h-5 w-5 stroke-2" />,
    color: "rgba(39, 152, 189, 1)"
  }
]

const TutorSection = function TutorSection() {
  const {t} = useContext(Language)

  return (
    <Section
      title={t("global.tutors-popular")?.toString()}
      action={{text: t("global.view-tutors")?.toString() || "", path: `/tutors`}}>
      <Tutor.TutorList small={false} doFilter={false} />
    </Section>
  )
}

const TutorHomeSection = function TutorHomeSection() {
  const {t} = useContext(Language)

  return (
    <Section
      title={t("global.tutors-popular")?.toString()}
      action={{text: t("global.view-tutors")?.toString() || "", path: `/tutors`}}>
      <TutorHome.TutorHomeList small={false} doFilter={false} />
    </Section>
  )
}

// DONE REVIEWING
const CategorySection = function CategorySection() {
  const {t} = useContext(Language)
  return (
    <Section
      title={t("global.explore-categories")?.toString()}
      action={{text: t("global.view-categories")?.toString() || "", path: "/categories"}}>
      <Category.CategoryList />
    </Section>
  )
}

// DONE REVIEWING
const GroupClassSection = function GroupClassSection() {
  const {t} = useContext(Language)
  return (
    <Section
      title={t("global.group-classes-popular")?.toString()}
      action={{text: t("global.view-group-classes")?.toString() || "", path: "/group-classes"}}>
      <Course.GroupClassList filterable={false} />
    </Section>
  )
}

// DONE REVIEWING
const EventSection = function EventSection() {
  const {t} = useContext(Language)
  return (
    <Section
      title={t("global.current-events")?.toString()}
      action={{text: t("global.view-events")?.toString() || "", path: "/events"}}>
      <Event.EventList doFilter={false} />
    </Section>
  )
}

const PackageSection = function PackageSection() {
  const {t} = useContext(Language)
  return (
    <Section
      title={t("global.packages-popular")?.toString()}
      action={{text: t("global.view-packages")?.toString() || "", path: "/packages"}}>
      <Package.PackageList doFilter={false} />
    </Section>
  )
}

// DONE REVIEWING
const TutorWithJINN = function TutorWithJINN() {
  const {langid, language, t} = useContext(Language)
  const {data} = useFetch<IResponseAPI<IContentAPI>>("/front/contents/pages")
  const [content, setContent] = useState<IContentAPI | null>(null)

  useEffect(() => {
    if (data) {
      const cb = (element: IContentAPI) => element.name === "tutor-with-jinn-content"
      setContent(data.result.data.find(cb) as IContentAPI)
    }
  }, [data])

  return (
    <section className="mb-5 pb-5">
      <div className="my-container tutor-with-jin-div p-5">
        <div
          className="card-white my-flex-col !items-stretch gap-5 xl:flex-row"
          style={{height: "100%"}}>
          <div className="flex-1">
            <Image
              src={
                language === "ar"
                  ? "/tutor_section_ar.png"
                  : content?.image_info.path
                  ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${content?.image_info.path}`
                  : "/img_1.png"
              }
              alt={content?.langs.find((lang) => Number(lang.language_id) === langid)?.title || ""}
              fill
              className="!relative !inset-auto aspect-video rounded-base object-fill"
            />
          </div>
          <div className="flex-1 p-3">
            <p className="custom-head-1 mb-5 p-0">
              {content?.langs.find((lang) => Number(lang.language_id) === langid)?.title}
              {/* <span className="custom-head-1-span"> {t(`global.jin`)}</span> */}
            </p>
            <p className="body-sm mb-5">
              {filterStringFromHTML(
                content?.langs.find((lang) => Number(lang.language_id) === langid)?.description
              )}
            </p>

            <ul className="mb-5 flex justify-start gap-3 p-0">
              {features.map(({name, icon, color}) => (
                <li key={name} className="flex !w-max gap-3" style={{color: color}}>
                  {icon}
                  <p className="label">{t(`global.${name}`)}</p>
                </li>
              ))}
            </ul>

            {/* <p className="custom-head-1 mb-5">
              {t(`global.become-tutor-with`)}
              <span className="custom-head-1-span"> {t(`global.jin`)}</span>
            </p>
           
            <p className="body-sm mb-5">{t(`global.become-tutor-description`)}</p> */}

            <div className="my-flex-col !items-center gap-3 sm:!w-max sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  const url = [
                    `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-up`,
                    ["type", "tutor"].join("=")
                  ].join("?")

                  window.location.assign(url)
                }}
                className="button button-primary h-12 w-full sm:w-max">
                {t("global.become-a-Tutor")}
              </button>
              {/* <Link
                href="/tutors"
                className="button button-white my-flex h-12 gap-3 border border-blue-500 sm:w-max">
                {t("global.find-tutors")}
              </Link> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// DONE REVIEWING
const LearnWithJINN = function LearnWithJINN() {
  const {t, language, langid} = useContext(Language)
  const {data} = useFetch<IResponseAPI<IContentAPI>>("/front/contents/pages")
  const [content, setContent] = useState<IContentAPI | null>(null)

  // TEMPORARY SOLUTION
  useEffect(() => {
    if (data) {
      const cb = (element: IContentAPI) => element.name === "learn-with-jinn-content"
      setContent(data.result.data.find(cb) as IContentAPI)
    }
  }, [data])

  const getImagePath = () => {
    return language === "ar"
      ? "/learn_section_ar.jpeg"
      : content?.image_info.path
      ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${content?.image_info.path}`
      : "/img_2.png"
  }

  const getTitle = () => {
    return content?.langs.find((lang) => lang.language_id === langid)?.title || ""
  }

  const getDescription = () => {
    return content?.langs.find((lang) => lang.language_id === langid)?.description || ""
  }

  return (
    <section className="mb-5 pb-5">
      <div className="my-container">
        <div className="card-white my-flex flex-col gap-5">
          <div className="w-full flex-1">
            <Link href={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-up`}>
              <Image
                src={getImagePath()}
                alt={getTitle()}
                fill
                className="!h-100 !relative !inset-auto rounded-base object-cover"
                loading="lazy"
              />
            </Link>
          </div>
          {/* <div className="my-flex-col !items-center p-3">
            <div className="my-flex mb-10">
              <div className="col-md-6" style={{width: "50%"}}>
                <p style={{fontWeight: "bold"}}>{getTitle()}</p>
              </div>
              <div className="col-md-6" style={{width: "50%"}}>
                <div dangerouslySetInnerHTML={{__html: getDescription()}} />
              </div>
            </div>
            <Link
              href={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in`}
              className="button button-primary h-12 w-full sm:w-max">
              {t("global.start-learning")}
            </Link>
          </div> */}
        </div>
      </div>
    </section>
  )
}

const IndexPage = function IndexPage() {
  const auth = useContext(Auth)
  return (
    <Fragment>
      <Header />
      <HeaderFilter />
      {/* {auth.user?.type === UserTypes.Student ? <TutorSection /> : null} */}
      <TutorHomeSection />
      {/* <CategorySection /> */}
      {/* <EventSection /> */}
      {/* <PackageSection /> */}
      {/* <GroupClassSection /> */}
      {!auth?.token ? (
        <Fragment>
          <TutorWithJINN />
          <LearnWithJINN />
        </Fragment>
      ) : null}
    </Fragment>
  )
}

export default IndexPage
