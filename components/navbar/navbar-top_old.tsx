// DONE REVIEWING: GITHUB COMMIT ♾️
import {Dialog, Transition} from "@headlessui/react"
import {
  BellIcon,
  ChatBubbleLeftIcon,
  FolderOpenIcon,
  HeartIcon,
  PaperAirplaneIcon,
  QuestionMarkCircleIcon,
  UserCircleIcon,
  XMarkIcon
} from "@heroicons/react/24/outline"
import Image from "next/image"
import Link from "next/link"
import {useRouter} from "next/router"
import {Fragment, ReactElement, useContext, useEffect, useRef, useState} from "react"
import OutsideClickHandler from "react-outside-click-handler"
import client from "../../plugins/client"
import {Auth} from "../../stores/auth"
import {Currency} from "../../stores/currency"
import {Dashboard} from "../../stores/dashboard"
import {Language} from "../../stores/language"
import {IFavoriteResult, INotificationAPI, Lang} from "../../types"

const actions = [
  {
    id: 0,
    icon: <ChatBubbleLeftIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />,
    href: "https://jinntest.jinnedu.com/dashboard/chats/private-chat"
  },
  {
    id: 1,
    icon: <QuestionMarkCircleIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />,
    href: "/inquiries"
  },
  {
    id: 4,
    icon: <UserCircleIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />,
    href: "/dashboard"
  }
]

// DONE REVIEWING
const NavbarBeforeAuth = function NavbarBeforeAuth(): ReactElement {
  const router = useRouter()
  const {t} = useContext(Language)
  const {updateModalSource, updateDashboardModal, setDashboardModalSize} = useContext(Dashboard)
  const {signIn, signOut} = useContext(Auth)

  useEffect(() => {
    window.addEventListener("message", (event) => {
      if (
        event.origin === "http://localhost:5173" ||
        event.origin === "https://jinntest.jinnedu.com"
      )
        if (event.data.type === "sign-in" || event.data.type === "sign-up") {
          signIn(event.data.payload.token)
          updateDashboardModal(false)
          updateModalSource(null)
        } else if (event.data.type === "sign-out") {
          signOut()
          updateDashboardModal(false)
          updateModalSource(null)
          if (router.pathname === "/dashboard") router.push("/")
        } else if (event.data.type === "sign-out-cancel" || event.data.type === "sign-up-failed") {
          updateDashboardModal(false)
          updateModalSource(null)
        }
    })
  }, [router, signIn, signOut, updateDashboardModal, updateModalSource])

  return (
    <div className="my-flex !justify-end gap-3">
      <div className="my-flex !w-max flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            updateModalSource("auth/sign-up")
            updateDashboardModal(true)
            setDashboardModalSize("default")
          }}
          className="button button-white">
          {t("global.sign-up")}
        </button>
        <button
          type="button"
          onClick={() => {
            updateModalSource("auth/sign-in")
            updateDashboardModal(true)
            setDashboardModalSize("default")
          }}
          className="button button-primary">
          {t("global.sign-in")}
        </button>
      </div>
    </div>
  )
}

// DONE REVIEWING
export const NavbarAfterAuth = function NavbarAfterAuth(): ReactElement {
  const {t, langid} = useContext(Language)
  const {updateModalSource, updateDashboardModal, setDashboardModalSize} = useContext(Dashboard)
  const {currency, exchange, balance} = useContext(Currency)
  const [notifications, setNotifications] = useState<INotificationAPI[]>([])
  const [isOpened, setIsOpened] = useState<boolean>(false)
  const [isBalanceOpened, setIsBalanceOpened] = useState<boolean>(false)
  const [favorites, setFavorites] = useState<IFavoriteResult>()
  const [isFavoritesOpened, setFavoritesOpened] = useState<boolean>(false)
  const [isShareByEmailOpen, setIsShareByEmailOpen] = useState(false)
  const [email, setEmail] = useState<string | null>(null)

  useEffect(() => {
    if (isFavoritesOpened) {
      client(`/front/tutors-favorites`)?.then((response) => {
        setFavorites(response[["result", "l"].join("")])
      })
    }
  }, [isFavoritesOpened])

  useEffect(() => {
    if (isOpened) {
      client(`/${["notifications", ""].join("?")}`)?.then((response) => {
        setNotifications(response.result.data)
        client(`/notifications/read-all`)
      })
    }
  }, [isOpened])

  return (
    <div className="my-flex flex-col !justify-end gap-3 md:flex-row">
      <div className="my-flex relative  h-full !w-max gap-3">
        <OutsideClickHandler onOutsideClick={() => setIsBalanceOpened(false)}>
          <button
            type="button"
            className="my-flex gap-2"
            onClick={() => setIsBalanceOpened((previousIsOpened) => !previousIsOpened)}>
            <FolderOpenIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />
            <p className="label">
              {t("global.balance")}: {exchange ? balance.balance * exchange : null}{" "}
              {currency?.name.toUpperCase()}
            </p>
          </button>
          <div
            id="balances"
            className={[
              "navbar-menu absolute bottom-0 right-0 z-20 !w-80 translate-y-full",
              isBalanceOpened ? "my-flex" : "hidden"
            ].join(" ")}>
            <ul className="my-flex-col gap-3 p-3">
              <li className="label my-flex card-white !justify-start gap-3">
                <span className="my-flex h-7 !w-7 truncate rounded-full bg-blue-100 font-semi-bold text-blue-700">
                  {balance.group_class_count}
                </span>{" "}
                {t("global.group-classes")}
              </li>
              <li className="label my-flex card-white !justify-start gap-3">
                <span className="my-flex h-7 !w-7 truncate rounded-full bg-blue-100 font-semi-bold text-blue-700">
                  {balance.our_course_count}
                </span>{" "}
                {t("global.our-courses")}
              </li>
              <li className="label my-flex card-white !justify-start gap-3">
                <span className="my-flex h-7 !w-7 truncate rounded-full bg-blue-100 font-semi-bold text-blue-700">
                  {balance.private_lesson_count}
                </span>{" "}
                {t("global.private-lessons")}
              </li>
            </ul>
          </div>
        </OutsideClickHandler>
        <Link href="/wallet" className="button button-primary w-max whitespace-nowrap">
          {t("global.buy-points")}
        </Link>
      </div>
      <div className="hidden h-5 w-0.5 bg-gray-200 md:block" />
      <ul className="my-flex relative !w-max gap-1">
        <li>
          <OutsideClickHandler onOutsideClick={() => setIsOpened(false)}>
            <button
              type="button"
              className="my-flex h-10 !w-10 rounded-full"
              onClick={() => {
                setIsOpened((previousIsOpened) => !previousIsOpened)
                setFavoritesOpened(false)
              }}>
              <BellIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />
            </button>
            <div
              id="notifications"
              className={[
                "navbar-menu absolute right-0 z-30 !w-80",
                isOpened ? "my-flex" : "hidden"
              ].join(" ")}>
              <ul className="max-h-[300px] w-full overflow-y-scroll p-3 pb-0">
                {notifications.length !== 0 ? (
                  notifications.map((notification) => (
                    <button
                      key={notification.id}
                      type="button"
                      className="card-white my-flex-col mb-3 !flex-row gap-3 text-blue-700">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                        aria-hidden="true"
                        fill="currentColor"
                        className="inline h-4 w-4 flex-shrink-0">
                        <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                      </svg>
                      <span className="label sr-only">{notification.data.title}</span>
                      <div className="my-flex-col gap-1">
                        <h3 className="label-lg text-left leading-none">
                          {t(`global.${notification.data.title}`)}:
                        </h3>
                        <ul className="my-flex-col">
                          <li className="body-sm text-left text-gray-500">
                            {notification.data.details}
                          </li>
                        </ul>
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="my-flex">
                    <p className="label pb-5 pt-2 text-center">{t("global.no-notifications")}</p>
                  </div>
                )}
              </ul>
            </div>
          </OutsideClickHandler>
        </li>
        <li>
          <OutsideClickHandler onOutsideClick={() => setFavoritesOpened(false)}>
            <button
              type="button"
              className="my-flex h-10 !w-10 rounded-full"
              onClick={() => {
                setFavoritesOpened((previousIsOpened) => !previousIsOpened)
                setIsOpened(false)
              }}>
              <HeartIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />
            </button>
            <div
              id="favorites"
              className={[
                "navbar-menu absolute right-0 z-30 !w-80 ",
                isFavoritesOpened ? "my-flex justify-start" : "hidden"
              ].join(" ")}>
              <ul className=" max-h-[300px] w-full overflow-y-scroll p-3  pb-0">
                {favorites?.data.length !== 0 ? (
                  favorites?.data.map((favorite: any) =>
                    favorite.type === 2 ? (
                      <Link href={`/our-courses/${favorite.ref_id}/`}>
                        <button
                          key={favorite.id}
                          type="button"
                          className="card-white my-flex-col mb-3 !flex-row gap-3 text-blue-700">
                          <div className="!relative !h-12 !w-12 overflow-hidden rounded-base">
                            <Image
                              src={`https://jinntest.jinnedu.com/server${favorite?.course?.image_info?.path}`}
                              alt={favorite?.course?.image_info?.name}
                              className="!relative"
                              fill
                            />
                          </div>
                          <span className="block">
                            {
                              favorite.course?.langs?.find(
                                (lang: Lang) => Number(lang.langid) === langid
                              )?.title
                            }
                          </span>
                        </button>
                      </Link>
                    ) : (
                      <Link href={`/tutors/${favorite.ref_id}/`}>
                        <button
                          key={favorite.id}
                          type="button"
                          className="card-white my-flex-col mb-3 !flex-row items-center gap-3 text-blue-700">
                          <div className="!relative !h-12 !w-12 overflow-hidden rounded-base">
                            <Image
                              src={`https://jinntest.jinnedu.com/server${favorite?.tutor?.avatar}`}
                              alt={favorite?.tutor.name}
                              className="!relative"
                              fill
                            />
                          </div>
                          <div className="block text-start">
                            <span className="block">{favorite.tutor.name}</span>
                            <span className="text-gray-500 line-clamp-1">
                              {favorite.tutor.email}
                            </span>
                          </div>
                        </button>
                      </Link>
                    )
                  )
                ) : (
                  <div className="my-flex">
                    <p className="label pb-5 pt-2 text-center">{t("global.no-favorites")}</p>
                  </div>
                )}
              </ul>
            </div>
          </OutsideClickHandler>
        </li>
        {actions.map((action) => (
          <li key={action.id}>
            <Link href={action.href} className="my-flex h-10 !w-10 rounded-full">
              {action.icon}
            </Link>
          </li>
        ))}
        <li>
          <button
            type="button"
            className="button button-white my-flex !w-max gap-3"
            onClick={() => {
              setIsShareByEmailOpen(true)
            }}>
            <PaperAirplaneIcon strokeWidth={1.5} className="h-5 w-5 stroke-current" />
            {t("global.refer-to-friend")}
          </button>
          <Transition appear show={isShareByEmailOpen} as={Fragment}>
            <Dialog
              as="div"
              className="relative z-10"
              onClose={() => {
                setIsShareByEmailOpen(false)
              }}>
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100"
                leaveTo="opacity-0">
                <div className="fixed inset-0 bg-black bg-opacity-25" />
              </Transition.Child>
              <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4 text-center">
                  <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0 scale-95"
                    enterTo="opacity-100 scale-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100 scale-100"
                    leaveTo="opacity-0 scale-95">
                    <Dialog.Panel className="rounded-2xl shadow-xl w-full max-w-md transform overflow-hidden bg-white p-6 text-left align-middle transition-all">
                      <Dialog.Title
                        as="h3"
                        className="mb-3 text-lg font-medium leading-6 text-gray-900">
                        {t("global.invite-your-friends")}
                      </Dialog.Title>
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email">{t("global.enter-email")}</label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          className="input-gray-50 input"
                          onChange={(e) => {
                            setEmail(e.target.value)
                          }}
                        />
                      </div>
                      <div className="mt-4">
                        <button
                          type="button"
                          className="button button-primary w-max whitespace-nowrap"
                          onClick={() => {
                            setEmail(null)
                            if (email) {
                              client("/front/invite", {
                                method: "POST",
                                body: JSON.stringify({email: email})
                              })
                            }
                            setIsShareByEmailOpen(false)
                          }}>
                          {t("global.send")}
                        </button>
                      </div>
                    </Dialog.Panel>
                  </Transition.Child>
                </div>
              </div>
            </Dialog>
          </Transition>
        </li>
      </ul>
      <button
        type="button"
        className="button button-white whitespace-nowrap"
        onClick={() => {
          updateModalSource("sign-out")
          updateDashboardModal(true)
          setDashboardModalSize("small")
        }}>
        {t("global.sign-out")}
      </button>
    </div>
  )
}

const NavbarTop = function NavbarTop() {
  const router = useRouter()
  const {t} = useContext(Language)
  const {modalSource, dashboardModal, updateModalSource, updateDashboardModal, dashboardModalSize} =
    useContext(Dashboard)
  const {token} = useContext(Auth)
  const {languages, language, setLanguage} = useContext(Language)
  const {currencies, currency, setCurrency} = useContext(Currency)
  const ref = useRef(null)

  return (
    <div className="w-full bg-gray-50 p-4">
      <div className="my-container my-flex flex-row flex-wrap gap-3 sm:flex-col sm:!justify-between xl:flex-row">
        <div className="flex gap-4 sm:flex-wrap">
          <div className="my-flex-col !w-max">
            <label htmlFor="select-languages" className="label-uppercase sr-only mb-2">
              {t("global.language")}
            </label>
            {language ? (
              <select
                id="select-languages"
                defaultValue={language}
                value={language}
                className="input w-max leading-normal"
                onChange={(event) => {
                  setLanguage(event.currentTarget.value)
                }}>
                {languages?.map(({id, name, shortname}) => (
                  <option key={id} value={shortname}>
                    {t(`languages.${name}`)}
                  </option>
                ))}
              </select>
            ) : null}
          </div>
          <div className="my-flex-col !w-max">
            <label htmlFor="select-currencies" className="label-uppercase sr-only mb-2">
              {t("global.currency")}
            </label>
            {currencies ? (
              <select
                id="select-currencies"
                defaultValue={currencies[0].id.toString()}
                value={currency?.id}
                className="input w-max uppercase leading-normal"
                onChange={(event) => {
                  currencies?.forEach((currencyItem) => {
                    if (currencyItem.id === Number(event.currentTarget.value))
                      setCurrency(currencyItem)
                  })
                }}>
                {currencies.map(({id, name}) => (
                  <option key={id} value={id}>
                    {t(`currencies.${name}`)}
                  </option>
                ))}
              </select>
            ) : null}
          </div>
        </div>
        <div className={token ? "my-flex !w-max" : "hidden"}>
          <div className="md:my-flex hidden  !w-max">
            <NavbarAfterAuth />
          </div>
        </div>
        <div className={!token ? "my-flex !w-max" : "hidden"}>
          <NavbarBeforeAuth />
        </div>
        <div className={["absolute z-50", dashboardModal ? "block" : "hidden"].join(" ")}>
          <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
          <div className="my-flex fixed inset-0 !w-screen overflow-y-auto">
            <div
              className={[
                dashboardModalSize === "small" ? "max-h-[20rem]" : "max-h-[50rem]",
                "my-flex h-full p-5"
              ].join(" ")}>
              <div
                className={[
                  dashboardModalSize === "small" ? "max-w-[32rem]" : "max-w-[95rem]",
                  "my-flex relative h-full  rounded-lg bg-white"
                ].join(" ")}>
                <button
                  type="button"
                  className="my-flex card-white absolute -top-5 -right-5 h-10 !w-10 rounded-full p-0 shadow-sm"
                  onClick={() => {
                    updateDashboardModal(false)
                    updateModalSource(null)
                    if (router.pathname === "/dashboard") router.push("/")
                  }}>
                  <XMarkIcon className="h-5 w-5 stroke-gray-500" />
                </button>
                <iframe
                  ref={ref}
                  id="dashboard-iframe"
                  title="JINN Education Dashboard"
                  src={modalSource || ""}
                  className="h-full w-full rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NavbarTop
