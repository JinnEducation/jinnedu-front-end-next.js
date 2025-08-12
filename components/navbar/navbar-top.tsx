// DONE REVIEWING: GITHUB COMMIT ♾️
import OutsideClickHandler from "react-outside-click-handler"
import {
  BellIcon,
  ChatBubbleLeftIcon,
  FolderOpenIcon,
  HeartIcon,
  QuestionMarkCircleIcon,
  UserCircleIcon,
  PaperAirplaneIcon
} from "@heroicons/react/24/outline"

import {useRouter} from "next/router"
import Image from "next/image"
import Link from "next/link"
import {ReactElement, useContext, useEffect, useState, Fragment} from "react"
import {Menu, Dialog, Transition} from "@headlessui/react"
import client from "../../plugins/client"
import {Auth} from "../../stores/auth"
import {Currency} from "../../stores/currency"
import {Language} from "../../stores/language"
import {IFavoriteResult, INotificationAPI, Lang, User} from "../../types"
import {FavoritesTypes, UserTypes} from "../../enums"

// DONE REVIEWING
const NavbarBeforeAuth = function NavbarBeforeAuth(): ReactElement {
  const {t} = useContext(Language)
  return (
    <div className="my-flex !justify-end gap-3 bg-white py-2" style={{paddingRight: "10px"}}>
      <div className="my-flex !w-max flex-wrap gap-3">
        <a
          href={[
            `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in`,
            ["back", window.location.pathname].join("=")
          ].join("?")}
          className="button button-white text-black"
          style={{border: "none"}}>
          {t("global.sign-in")}
        </a>
        <a
          href={[
            `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-up`,
            ["back", window.location.pathname].join("=")
          ].join("?")}
          className="button button-primary">
          {t("global.register")}
        </a>
      </div>
    </div>
  )
}

interface INavbarAfterAuthProps {
  signOut: () => void
  user: User | null
}

// DONE REVIEWING
// export const NavbarAfterAuth = function NavbarAfterAuth({
//   signOut,
//   user
// }: INavbarAfterAuthProps): ReactElement {
//   const {t, langid} = useContext(Language)
//   const {currency, exchange, balance} = useContext(Currency)
//   const [notifications, setNotifications] = useState<INotificationAPI[]>([])
//   const [isOpened, setIsOpened] = useState<boolean>(false)
//   const [isBalanceOpened, setIsBalanceOpened] = useState<boolean>(false)
//   const [favorites, setFavorites] = useState<IFavoriteResult>()
//   const [isFavoritesOpened, setFavoritesOpened] = useState<boolean>(false)
//   const [isShareByEmailOpen, setIsShareByEmailOpen] = useState(false)
//   const [email, setEmail] = useState<string | null>(null)

//   useEffect(() => {
//     if (isFavoritesOpened) {
//       client(`/front/tutors-favorites`)?.then((res) => {
//         setFavorites(res.resultl)
//       })
//     }
//   }, [isFavoritesOpened])

//   useEffect(() => {
//     if (isOpened) {
//       client(`/${["notifications", ""].join("?")}`)?.then((response) => {
//         setNotifications(response.result.data)
//         client(`/notifications/read-all`)
//       })
//     }
//   }, [isOpened])

//   return (
//     <div className="my-flex flex-col !justify-end gap-3 md:flex-row">
//       {/* balance */}
//       {user?.type !== UserTypes.ADMIN ? (
//         <div className="my-flex relative  h-full !w-max gap-3">
//           <OutsideClickHandler onOutsideClick={() => setIsBalanceOpened(false)}>
//             <button
//               type="button"
//               className="my-flex gap-2"
//               onClick={() => setIsBalanceOpened((previousIsOpened) => !previousIsOpened)}>
//               <FolderOpenIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />
//               <p className="label">
//                 {t("global.balance")}: {exchange ? balance.balance * exchange : null}{" "}
//                 {currency?.name.toUpperCase()}
//               </p>
//             </button>
//             <div
//               id="balances"
//               className={[
//                 "navbar-menu absolute bottom-0 right-0 z-20 !w-80 translate-y-full",
//                 isBalanceOpened ? "my-flex" : "hidden"
//               ].join(" ")}>
//               <ul
//                 style={{listStyle: "none", padding: "0px", margin: "0px"}}
//                 className="my-flex-col gap-3 p-3">
//                 <li className="label my-flex card-white !justify-start gap-3">
//                   <span className="my-flex h-7 !w-7 truncate rounded-full bg-blue-100 font-semi-bold text-blue-700">
//                     {balance.group_class_count}
//                   </span>{" "}
//                   {t("global.group-classes")}
//                 </li>
//                 <li className="label my-flex card-white !justify-start gap-3">
//                   <span className="my-flex h-7 !w-7 truncate rounded-full bg-blue-100 font-semi-bold text-blue-700">
//                     {balance.our_course_count}
//                   </span>{" "}
//                   {t("global.our-courses")}
//                 </li>
//                 <li className="label my-flex card-white !justify-start gap-3">
//                   <span className="my-flex h-7 !w-7 truncate rounded-full bg-blue-100 font-semi-bold text-blue-700">
//                     {balance.private_lesson_count}
//                   </span>{" "}
//                   {t("global.private-lessons")}
//                 </li>
//               </ul>
//             </div>
//           </OutsideClickHandler>
//           {(user?.type === UserTypes.Student || user?.type === UserTypes.Tutor) && (
//             <Link href="/wallet" className="button button-primary w-max whitespace-nowrap">
//               {t(user?.type === UserTypes.Student ? "global.buy-points" : "global.payout")}
//             </Link>
//           )}
//         </div>
//       ) : null}
//       <div className="hidden h-5 w-0.5 bg-gray-200 md:block" />

//       <ul
//         style={{listStyle: "none", padding: "0px", margin: "0px"}}
//         className="my-flex relative !w-max gap-1">
//         <li>
//           <OutsideClickHandler onOutsideClick={() => setIsOpened(false)}>
//             <button
//               type="button"
//               className="my-flex h-10 !w-10 rounded-full"
//               onClick={() => {
//                 setIsOpened((previousIsOpened) => !previousIsOpened)
//                 setFavoritesOpened(false)
//               }}>
//               <BellIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />
//             </button>
//             <div
//               id="notifications"
//               className={[
//                 "navbar-menu absolute right-0 z-30 !w-80",
//                 isOpened ? "my-flex" : "hidden"
//               ].join(" ")}>
//               <ul
//                 style={{listStyle: "none", padding: "0px", margin: "0px"}}
//                 className="max-h-[300px] w-full overflow-y-scroll p-3 pb-0">
//                 {notifications.length !== 0 ? (
//                   notifications.map((notification) => (
//                     <button
//                       key={notification.id}
//                       type="button"
//                       className="card-white my-flex-col mb-3 !flex-row gap-3 text-blue-700">
//                       <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         viewBox="0 0 20 20"
//                         aria-hidden="true"
//                         fill="currentColor"
//                         className="inline h-4 w-4 flex-shrink-0">
//                         <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
//                       </svg>
//                       <span className="label sr-only">{notification.data.title}</span>
//                       <div className="my-flex-col gap-1">
//                         <h3 className="label-lg text-left leading-none">
//                           {t(`global.${notification.data.title}`)}:
//                         </h3>
//                         <ul className="my-flex-col">
//                           <li className="body-sm text-left text-gray-500">
//                             {notification.data.details}
//                           </li>
//                         </ul>
//                       </div>
//                     </button>
//                   ))
//                 ) : (
//                   <div className="my-flex">
//                     <p className="label pb-5 pt-2 text-center">{t("global.no-notifications")}</p>
//                   </div>
//                 )}
//               </ul>
//             </div>
//           </OutsideClickHandler>
//         </li>
//         {user?.type === UserTypes.Student ? (
//           <li>
//             <OutsideClickHandler onOutsideClick={() => setFavoritesOpened(false)}>
//               <button
//                 type="button"
//                 className="my-flex h-10 !w-10 rounded-full"
//                 onClick={() => {
//                   setFavoritesOpened((previousIsOpened) => !previousIsOpened)
//                   setIsOpened(false)
//                 }}>
//                 <HeartIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />
//               </button>
//               <div
//                 id="favorites"
//                 className={[
//                   "navbar-menu absolute right-0 z-30 !w-80 ",
//                   isFavoritesOpened ? "my-flex justify-start" : "hidden"
//                 ].join(" ")}>
//                 <ul
//                   style={{listStyle: "none", padding: "0px", margin: "0px"}}
//                   className=" max-h-[300px] w-full overflow-y-scroll p-3  pb-0">
//                   {favorites?.data.length !== 0 ? (
//                     favorites?.data.map((favorite: any) => {
//                       switch (favorite.type) {
//                         case FavoritesTypes.Tutor:
//                           return (
//                             <Link href={`/tutors/${favorite.ref_id}/`}>
//                               <button
//                                 key={favorite.id}
//                                 type="button"
//                                 className="card-white my-flex-col mb-3 !flex-row items-center gap-3 text-blue-700">
//                                 <div className="!relative !h-12 !w-12 overflow-hidden rounded-base">
//                                   <Image
//                                     src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${favorite?.tutor?.avatar}`}
//                                     alt={favorite?.tutor.name}
//                                     className="!relative"
//                                     fill
//                                   />
//                                 </div>
//                                 <div className="block text-start">
//                                   <span className="block">{favorite.tutor.name}</span>
//                                   <span className="text-gray-500 line-clamp-1">
//                                     {favorite.tutor.email}
//                                   </span>
//                                 </div>
//                               </button>
//                             </Link>
//                           )

//                         case FavoritesTypes.Course:
//                           return (
//                             <Link href={`/our-courses/${favorite.ref_id}/`}>
//                               <button
//                                 key={favorite.id}
//                                 type="button"
//                                 className="card-white my-flex-col mb-3 !flex-row gap-3 text-blue-700">
//                                 <div className="!relative !h-12 !w-12 overflow-hidden rounded-base">
//                                   <Image
//                                     src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${favorite?.course?.image_info?.path}`}
//                                     alt={favorite?.course?.image_info?.name}
//                                     className="!relative"
//                                     fill
//                                   />
//                                 </div>
//                                 <span className="block">
//                                   {
//                                     favorite.course?.langs?.find(
//                                       (lang: Lang) => Number(lang.language_id) === langid
//                                     )?.title
//                                   }
//                                 </span>
//                               </button>
//                             </Link>
//                           )

//                         case FavoritesTypes.GroupClass:
//                           return (
//                             <Link href={`/group-class/${favorite.group_class?.slug}`}>
//                               <button
//                                 key={favorite.id}
//                                 type="button"
//                                 className="card-white my-flex-col mb-3 !flex-row gap-3 text-red-600">
//                                 <div className="!relative !h-12 !w-12 overflow-hidden rounded-base">
//                                   <Image
//                                     src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${favorite?.group_class?.image_info?.path}`}
//                                     alt={favorite?.group_class?.image_info?.name}
//                                     className="!relative"
//                                     fill
//                                   />
//                                 </div>
//                                 <div className="block text-start">
//                                   <span className="block">
//                                     {
//                                       favorite.group_class?.langs?.find(
//                                         (lang: Lang) => Number(lang.language_id) === langid
//                                       )?.title
//                                     }
//                                   </span>
//                                   <span className="text-gray-500 line-clamp-1">
//                                     {t("group-class")}
//                                   </span>
//                                 </div>
//                               </button>
//                             </Link>
//                           )

//                         default:
//                           return (
//                             <Link href={`/group-classes/${favorite.ref_id}/`}>
//                               <button
//                                 key={favorite.id}
//                                 type="button"
//                                 className="card-white my-flex-col mb-3 !flex-row gap-3 text-red-700">
//                                 <div className="!relative !h-12 !w-12 overflow-hidden rounded-base">
//                                   <Image
//                                     src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${favorite?.course?.image_info?.path}`}
//                                     alt={favorite?.course?.image_info?.name}
//                                     className="!relative"
//                                     fill
//                                   />
//                                 </div>
//                                 <span className="block">
//                                   {
//                                     favorite.course?.langs?.find(
//                                       (lang: Lang) => Number(lang.language_id) === langid
//                                     )?.title
//                                   }
//                                 </span>
//                               </button>
//                             </Link>
//                           )
//                       }
//                     })
//                   ) : (
//                     <div className="my-flex">
//                       <p className="label pb-5 pt-2 text-center">{t("global.no-favorites")}</p>
//                     </div>
//                   )}
//                 </ul>
//               </div>
//             </OutsideClickHandler>
//           </li>
//         ) : null}
//         {actions.map((action) =>
//           action.for.includes(user?.type || UserTypes.Student) ? (
//             <li key={action.id}>
//               <Link href={action.href} className="my-flex h-10 !w-10 rounded-full">
//                 {action.icon}
//               </Link>
//             </li>
//           ) : null
//         )}
//         <li>
//           <button
//             type="button"
//             className="flex items-end"
//             onClick={() => {
//               setIsShareByEmailOpen(true)
//             }}>
//             <PaperAirplaneIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />
//           </button>
//           <Transition appear show={isShareByEmailOpen} as={Fragment}>
//             <Dialog
//               as="div"
//               className="relative z-10"
//               onClose={() => {
//                 setIsShareByEmailOpen(false)
//               }}>
//               <Transition.Child
//                 as={Fragment}
//                 enter="ease-out duration-300"
//                 enterFrom="opacity-0"
//                 enterTo="opacity-100"
//                 leave="ease-in duration-200"
//                 leaveFrom="opacity-100"
//                 leaveTo="opacity-0">
//                 <div className="fixed inset-0 bg-black bg-opacity-25" />
//               </Transition.Child>

//               <div className="fixed inset-0 overflow-y-auto">
//                 <div className="flex min-h-full items-center justify-center p-4 text-center">
//                   <Transition.Child
//                     as={Fragment}
//                     enter="ease-out duration-300"
//                     enterFrom="opacity-0 scale-95"
//                     enterTo="opacity-100 scale-100"
//                     leave="ease-in duration-200"
//                     leaveFrom="opacity-100 scale-100"
//                     leaveTo="opacity-0 scale-95">
//                     <Dialog.Panel className="rounded-2xl shadow-xl w-full max-w-md transform overflow-hidden bg-white p-6 text-left align-middle transition-all">
//                       <Dialog.Title
//                         as="h3"
//                         className="mb-3 text-lg font-medium leading-6 text-gray-900">
//                         {t("global.invite-your-friends")}
//                       </Dialog.Title>
//                       <div className="flex flex-col gap-2">
//                         <label htmlFor="email">{t("global.enter-email")}</label>
//                         <input
//                           id="email"
//                           type="email"
//                           name="email"
//                           className="input-gray-50 input"
//                           onChange={(e) => {
//                             setEmail(e.target.value)
//                           }}
//                         />
//                       </div>
//                       <div className="mt-4">
//                         <button
//                           type="button"
//                           className="button button-primary w-max whitespace-nowrap"
//                           onClick={() => {
//                             setEmail(null)
//                             if (email) {
//                               client("/front/invite", {
//                                 method: "POST",
//                                 body: JSON.stringify({email: email})
//                               })
//                             }
//                             setIsShareByEmailOpen(false)
//                           }}>
//                           {t("global.send")}
//                         </button>
//                       </div>
//                     </Dialog.Panel>
//                   </Transition.Child>
//                 </div>
//               </div>
//             </Dialog>
//           </Transition>
//         </li>
//       </ul>
//       <button type="button" className="button button-white whitespace-nowrap" onClick={signOut}>
//         {t("global.sign-out")}
//       </button>
//     </div>
//   )
// }

const NavbarTop = function NavbarTop() {
  const router = useRouter()
  const {t} = useContext(Language)
  const {token, user, signOut} = useContext(Auth)
  const {languages, language, setLanguage} = useContext(Language)
  const {currencies, currency, setCurrency} = useContext(Currency)
  const handleLanguageChange = (event) => {
    const selectedLanguage = event.target.value

    // Update the language in context immediately
    setLanguage(selectedLanguage)

    // Update the URL with the selected language
    router
      .replace(
        {
          pathname: router.pathname,
          query: {...router.query, locale: selectedLanguage}
        },
        undefined,
        {shallow: false}
      )
      .then(() => {
        // Force a full page reload after route change is complete
        window.location.reload()
      })
  }

  return (
    <div className="w-full bg-gray-50 p-4">
      <div className="my-container my-flex flex-row flex-wrap gap-3 sm:flex-col sm:!justify-between xl:flex-row">
        <div className="flex gap-4 sm:flex-wrap">
          <div className="my-flex-col language-select !w-max">
            <label htmlFor="select-languages" className="label-uppercase sr-only mb-2">
              {t("global.language")}
            </label>
            {language ? (
              <select
                id="select-languages"
                defaultValue={language}
                value={language}
                className="input w-max leading-normal"
                onChange={handleLanguageChange}>
                {languages?.map(({id, name, shortname}) => (
                  <option key={id} value={shortname}>
                    {t(`languages.${name}`)}
                  </option>
                ))}
              </select>
            ) : null}
          </div>
          <div className="my-flex-col currency-select !w-max">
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
        <div className={token ? "my-flex auth-after-token !w-max" : "auth-after-token hidden"}>
          <div className="md:my-flex hidden  !w-max">
            <NavbarAfterAuth signOut={signOut} user={user} />
          </div>
        </div>
        <div className={!token ? "my-flex auth-before-token !w-max" : "auth-before-token hidden"}>
          <NavbarBeforeAuth />
        </div>
      </div>
    </div>
  )
}

export const NavbarAfterAuth = function NavbarAfterAuth({
  signOut,
  user
}: INavbarAfterAuthProps): ReactElement {
  // Add new actions for notifications, favorites, share by email, and sign out

  const {t, langid, language} = useContext(Language)
  const {currency, exchange, balance} = useContext(Currency)
  const [notifications, setNotifications] = useState<INotificationAPI[]>([])
  const [isOpened, setIsOpened] = useState<boolean>(false)
  const [isBalanceOpened, setIsBalanceOpened] = useState<boolean>(false)
  const [favorites, setFavorites] = useState<IFavoriteResult>()
  const [isFavoritesOpened, setFavoritesOpened] = useState<boolean>(false)
  const [isShareByEmailOpen, setIsShareByEmailOpen] = useState(false)
  const [email, setEmail] = useState<string | null>(null)
  const router = useRouter()

  useEffect(() => {
    if (isFavoritesOpened) {
      client("/front/tutors-favorites")?.then((res) => {
        setFavorites(res.resultl)
      })
    }
  }, [isFavoritesOpened])

  useEffect(() => {
    if (isOpened) {
      client("/notifications")?.then((response) => {
        setNotifications(response.result.data)
        client("/notifications/read-all")
      })
    }
  }, [isOpened])

  // Handle action clicks
  const handleActionClick = (action: typeof actions[number]) => {
    if (action.onClick) {
      action.onClick()
    } else if (action.href) {
      if (action.href.startsWith("#")) {
        // Handle in-page actions (e.g., notifications, favorites)
        return
      }
      router.push(action.href)
    }
  }
  const actions = [
    {
      id: 0,
      icon: <ChatBubbleLeftIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />,
      href: `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/dashboard/chats/private-chat`,
      for: [UserTypes.Student, UserTypes.Tutor],
      label: t("global.chats")
    },
    {
      id: 1,
      icon: <QuestionMarkCircleIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />,
      href: "/inquiries",
      for: [UserTypes.Student, UserTypes.Tutor],
      label: t("global.inquiries")
    },
    {
      id: 2,
      icon: <BellIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />,
      href: "#notifications",
      for: [UserTypes.Student, UserTypes.Tutor, UserTypes.ADMIN],
      label: t("global.notifications"),
      onClick: () => setIsOpened((prev) => !prev)
    },
    {
      id: 3,
      icon: <HeartIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />,
      href: "#favorites",
      for: [UserTypes.Student],
      label: t("global.favorites"),
      onClick: () => setFavoritesOpened((prev) => !prev)
    },
    {
      id: 4,
      icon: <PaperAirplaneIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />,
      href: "#share-by-email",
      for: [UserTypes.Student, UserTypes.Tutor, UserTypes.ADMIN],
      label: t("global.share-by-email"),
      onClick: () => setIsShareByEmailOpen(true)
    },
    {
      id: 5,
      icon: <UserCircleIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />,
      href: `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me`,
      for: [UserTypes.ADMIN, UserTypes.Student, UserTypes.Tutor],
      label: t("global.profile")
    },
    {
      id: 6,
      icon: null, // No icon for sign out
      href: "#sign-out",
      for: [UserTypes.ADMIN, UserTypes.Student, UserTypes.Tutor],
      label: t("global.sign-out"),
      onClick: () => signOut()
    }
  ]

  return (
    <div className="my-flex flex-col !items-center !justify-end gap-3 md:flex-row">
      {/* balance */}
      {user?.type !== UserTypes.ADMIN ? (
        <div className="my-flex relative h-full !w-max gap-3">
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
              <ul
                style={{listStyle: "none", padding: "0px", margin: "0px"}}
                className="my-flex-col gap-3 p-3">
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
          {(user?.type === UserTypes.Student || user?.type === UserTypes.Tutor) && (
            <Link href="/wallet" className="button button-primary w-max whitespace-nowrap">
              {t(user?.type === UserTypes.Student ? "global.buy-points" : "global.payout")}
            </Link>
          )}
        </div>
      ) : null}
      <div className="hidden h-5 w-0.5 bg-gray-200 md:block" />

      <div className="relative">
        {/* Custom Dropdown for Actions */}
        <Menu as="div" className="actions-menu relative">
          <Menu.Button className="my-flex items-center gap-2 rounded-full bg-gray-100 p-3 hover:bg-gray-200">
            <UserCircleIcon strokeWidth={1.5} className="h-5 w-5 stroke-gray-500" />
            <span className="text-sm font-medium text-gray-700">{t("global.my-profile")}</span>
          </Menu.Button>
          <Transition
            as={Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95">
            <Menu.Items className="actions-items absolute right-0 z-30 mt-2 w-56 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none">
              {actions
                .filter((action) => action.for.includes(user?.type))
                .map((action) => (
                  <Menu.Item key={action.id} as="div">
                    {({active}) => (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation() // Stop event propagation
                          handleActionClick(action) // Handle the action click
                        }}
                        className={`${
                          active ? "bg-gray-100" : ""
                        } my-flex group w-full items-center gap-3 rounded-md px-4 py-2 text-sm text-gray-700 
                        ${language === "ar" ? "!justify-start" : "!justify-start"}`}>
                        {language === "ar" ? (
                          <>
                            {action.icon}
                            <span>{action.label}</span>
                          </>
                        ) : (
                          <>
                            {action.icon}
                            <span>{action.label}</span>
                          </>
                        )}
                      </button>
                    )}
                  </Menu.Item>
                ))}
            </Menu.Items>
          </Transition>
        </Menu>
        {/* Notifications Dropdown */}
        <OutsideClickHandler onOutsideClick={() => setIsOpened(false)}>
          <div
            id="notifications"
            style={{display: isOpened ? "inline-table" : "none", right: "220px"}}
            className={["notification-menu navbar-menu absolute right-0 z-30 !w-80"].join(" ")}>
            {/* Notifications content... */}
            <ul
              style={{listStyle: "none", padding: "0px", margin: "0px"}}
              className="max-h-[300px] w-full overflow-y-scroll p-3 pb-0">
              {notifications.length !== 0 ? (
                notifications.map((notification) => (
                  <button
                    key={notification.id}
                    type="button"
                    className="card-white my-flex mb-3 !flex-row gap-5 text-blue-700"
                    style={{justifyContent: "flex-start"}}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                      fill="currentColor"
                      className="inline h-4 w-4 flex-shrink-0">
                      <path d="M10 .5a9.5 9.5 0 1 0 9.5 9.5A9.51 9.51 0 0 0 10 .5ZM9.5 4a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 15H8a1 1 0 0 1 0-2h1v-3H8a1 1 0 0 1 0-2h2a1 1 0 0 1 1 1v4h1a1 1 0 0 1 0 2Z" />
                    </svg>
                    <span className="label sr-only">{notification.data.title}</span>
                    <h3 className="label-lg text-left leading-none">
                      {t(`global.${notification.data.title}`)}:
                    </h3>
                    <ul style={{listStyle: "none", padding: "0px", margin: "0px"}}>
                      <li className="body-sm text-left text-gray-500">
                        {notification.data.details}
                      </li>
                    </ul>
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

        {/* Favorites Dropdown */}
        <OutsideClickHandler onOutsideClick={() => setFavoritesOpened(false)}>
          <div
            id="favorites"
            style={{
              display: isFavoritesOpened ? "inline-table" : "none",
              right: "220px"
            }}
            className={["favorite-menu navbar-menu absolute right-0 z-30 !w-80"].join(" ")}>
            {/* Favorites content... */}
            <ul
              style={{listStyle: "none", padding: "0px", margin: "0px"}}
              className=" max-h-[300px] w-full overflow-y-scroll p-3  pb-0">
              {favorites?.data.length !== 0 ? (
                favorites?.data.map((favorite: any) => {
                  switch (favorite.type) {
                    case FavoritesTypes.Tutor:
                      return (
                        <Link href={`/tutors/${favorite.tutor.slug}/`}>
                          <button
                            key={favorite.id}
                            type="button"
                            className="card-white my-flex-col mb-3 !flex-row items-center gap-3 text-blue-700">
                            <div className="!relative !h-12 !w-12 overflow-hidden rounded-base">
                              <Image
                                src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${favorite?.tutor?.avatar}`}
                                alt={favorite?.tutor.name}
                                className="!relative"
                                fill
                              />
                            </div>
                            <div className="block text-start" style={{width: "calc(100% - 3rem)"}}>
                              <span className="block">{favorite.tutor.name}</span>
                              <span className="text-gray-500 line-clamp-1">
                                {favorite.tutor.email}
                              </span>
                            </div>
                          </button>
                        </Link>
                      )

                    case FavoritesTypes.Course:
                      return (
                        <Link href={`/our-courses/${favorite.course?.slug}/`}>
                          <button
                            key={favorite.id}
                            type="button"
                            className="card-white my-flex-col mb-3 !flex-row gap-3 text-blue-700">
                            <div className="!relative !h-12 !w-12 overflow-hidden rounded-base">
                              <Image
                                src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${favorite?.course?.image_info?.path}`}
                                alt={favorite?.course?.image_info?.name}
                                className="!relative"
                                fill
                              />
                            </div>
                            <div className="block text-start" style={{width: "calc(100% - 3rem)"}}>
                              <span className="block">
                                {
                                  favorite.course?.langs?.find(
                                    (lang: Lang) => Number(lang.language_id) === langid
                                  )?.title
                                }
                              </span>
                              <span className="text-gray-500 line-clamp-1">{t("blog")}</span>
                            </div>
                          </button>
                        </Link>
                      )

                    case FavoritesTypes.GroupClass:
                      return (
                        <Link href={`/group-class/${favorite.group_class?.slug}`}>
                          <button
                            key={favorite.id}
                            type="button"
                            className="card-white my-flex-col mb-3 !flex-row gap-3 text-red-600">
                            <div className="!relative !h-12 !w-12 overflow-hidden rounded-base">
                              {/* "/default-group-class.png" */}
                              <Image
                                src={
                                  favorite?.group_class?.image_info?.path
                                    ? `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${favorite?.group_class?.image_info?.path}`
                                    : "/default-group-class.png"
                                }
                                alt={favorite?.group_class?.image_info?.name}
                                className="!relative"
                                fill
                              />
                            </div>
                            <div className="block text-start" style={{width: "calc(100% - 3rem)"}}>
                              <span className="block">
                                {
                                  favorite.group_class?.langs?.find(
                                    (lang: Lang) => Number(lang.language_id) === langid
                                  )?.title
                                }
                              </span>
                              <span className="text-gray-500 line-clamp-1">{t("group-class")}</span>
                            </div>
                          </button>
                        </Link>
                      )

                    default:
                      return (
                        <Link href={`/group-classes/${favorite.ref_id}/`}>
                          <button
                            key={favorite.id}
                            type="button"
                            className="card-white my-flex-col mb-3 !flex-row gap-3 text-red-700">
                            <div className="!relative !h-12 !w-12 overflow-hidden rounded-base">
                              <Image
                                src={`${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/${favorite?.course?.image_info?.path}`}
                                alt={favorite?.course?.image_info?.name}
                                className="!relative"
                                fill
                              />
                            </div>
                            <span className="block">
                              {
                                favorite.course?.langs?.find(
                                  (lang: Lang) => Number(lang.language_id) === langid
                                )?.title
                              }
                            </span>
                          </button>
                        </Link>
                      )
                  }
                })
              ) : (
                <div className="my-flex">
                  <p className="label pb-5 pt-2 text-center">{t("global.no-favorites")}</p>
                </div>
              )}
            </ul>
          </div>
        </OutsideClickHandler>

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

        {/* <button
          type="button"
          className="sign-out-btn button button-white whitespace-nowrap"
          onClick={signOut}>
          {t("global.sign-out")}
        </button> */}
      </div>
    </div>
  )
}
export default NavbarTop
