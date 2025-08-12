// DONE REVIEWING: GITHUB COMMIT ♾️
import {
  Bars3BottomRightIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
  Squares2X2Icon,
  XMarkIcon
} from "@heroicons/react/24/outline"
import Image from "next/image"
import Link from "next/link"
import {ReactElement, useContext, useState} from "react"
import OutsideClickHandler from "react-outside-click-handler"
import {url} from "node:inspector"
import {useRouter} from "next/router"
import useFetch from "../../hooks/use-fetch"
import {Currency} from "../../stores/currency"
import {Language} from "../../stores/language"
import {IResponseAPI, ISectionAPI} from "../../types"
import NavbarTop, {NavbarAfterAuth} from "./navbar-top"
import {Auth} from "../../stores/auth"

interface INavbarProps {
  // eslint-disable-next-line no-unused-vars
  setIsOpened: (value: boolean) => void
}

// DONE REVIEWING
const NavbarCategories = function NavbarCategories(): ReactElement | null {
  const {t, langid} = useContext(Language)
  const type = "general" // Replace with your dynamic type value
  const {data} = useFetch<IResponseAPI<ISectionAPI>>(`/front/sections/categories?type=${type}`)
  const [isOpen, setIsOpen] = useState<boolean>(false)

  return (
    <div className="relative">
      <OutsideClickHandler onOutsideClick={() => setIsOpen(false)}>
        <button
          type="button"
          className="label-uppercase md:my-flex hidden !w-max gap-3"
          onClick={() => setIsOpen((previous) => !previous)}>
          <Squares2X2Icon strokeWidth={1.5} className="h-5 w-5 stroke-current" />
          {t("global.categories")}
        </button>
        {isOpen ? (
          <div className="navbar-menu">
            <ul aria-labelledby="navbar-categories-toggle" className="py-3">
              <li
                onClick={() => {
                  setIsOpen(false)
                }}
                aria-hidden="true">
                <Link href="/categories" className="navbar-menu-link">
                  {t("global.categories-popular") || ""}
                </Link>
              </li>
              {data
                ? data.result.data.map(({id, langs}) => (
                    <li
                      key={id}
                      onClick={() => {
                        setIsOpen(false)
                      }}
                      aria-hidden="true">
                      <Link href={`/our-courses?category_id=${id}`} className="navbar-menu-link">
                        {langs.find((lang) => Number(lang.language_id) === Number(langid))?.title}
                      </Link>
                    </li>
                  ))
                : null}
            </ul>
          </div>
        ) : null}
      </OutsideClickHandler>
    </div>
  )
}

const NavbarCategoriesItems = function NavbarCategoriesItems(): ReactElement | null {
  const {t, langid} = useContext(Language)
  const type = "tab" // Replace with your dynamic type value
  const {data} = useFetch<IResponseAPI<ISectionAPI>>(`/front/sections/categories?type=${type}`)
  const [isOpen, setIsOpen] = useState<boolean>(false)

  return (
    <div className="relative">
      {data
        ? data.result.data.map(({id, langs}) => (
            <li
              key={id}
              onClick={() => {
                setIsOpen(false)
              }}
              aria-hidden="true">
              <Link href={`/our-courses?category_id=${id}`} className="navbar-menu-link">
                {langs.find((lang) => Number(lang.language_id) === Number(langid))?.title}
              </Link>
            </li>
          ))
        : null}
    </div>
  )
}

// DONE REVIEWING
const NavbarClasses = function NavbarClasses({setIsOpened}: INavbarProps): ReactElement {
  const {t, language} = useContext(Language)
  const [isMenuOpened, setIsMenuOpened] = useState<boolean>(false)

  const items = [
    {label: t("global.group-classes"), path: "/group-classes"},
    {label: t("global.tutors"), path: "/tutors"}
  ]

  return (
    <li className="relative">
      <OutsideClickHandler onOutsideClick={() => setIsMenuOpened(false)}>
        <button
          type="button"
          className="navbar-link"
          onClick={() => setIsMenuOpened((previous) => !previous)}>
          {t("global.classes")}
          <ChevronDownIcon className="fill-none h-5 w-5 stroke-current" />
        </button>
        {isMenuOpened ? (
          <div className="navbar-menu">
            <ul
              aria-labelledby="navbar-courses-toggle"
              style={{
                listStyle: "none",
                padding: "0px",
                margin: "0px",
                paddingInline: "20px",
                marginBlock: "20px"
              }}
              className="py-3">
              {items.map(({label, path}) => (
                <li key={path}>
                  <Link
                    href={path}
                    className="navbar-menu-link px-0"
                    onClick={() => {
                      setIsOpened(false)
                      document.body.style.overflowY = "scroll"
                      setIsMenuOpened(false)
                    }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </OutsideClickHandler>
    </li>
  )
}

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

// DONE REVIEWING
const NavbarLibrary = function NavbarLibrary({setIsOpened}: INavbarProps): ReactElement {
  const {t} = useContext(Language)
  const [isMenuOpened, setIsMenuOpened] = useState<boolean>(false)

  // const items = [
  //   {type: "images", label: t("global.images")},
  //   {type: "videos", label: t("global.videos")},
  //   {type: "documents", label: t("global.documents")},
  //   {type: "links", label: t("global.links")}
  // ]
  const items = [
    {link: "help-for-tutor", label: t("global.help-for-tutor")},
    {link: "help-for-student", label: t("global.help-for-student")}
    // {type: "documents", label: t("global.documents")},
    // {type: "links", label: t("global.links")}
  ]

  return (
    <li className="relative">
      <OutsideClickHandler onOutsideClick={() => setIsMenuOpened(false)}>
        <button
          type="button"
          className="navbar-link"
          onClick={() => setIsMenuOpened((previous) => !previous)}>
          {t("global.library")}
          <ChevronDownIcon className="fill-none h-5 w-5 stroke-current" />
        </button>
        {isMenuOpened ? (
          <div className="navbar-menu">
            <ul
              className="py-3"
              style={{
                listStyle: "none",
                padding: "0px",
                margin: "0px",
                paddingInline: "20px",
                marginBlock: "20px"
              }}>
              <NavbarCategoriesItems />
              {/* {items.map(({link, label}) => (
                <li key={link}>
                  <Link
                    href={[link].join("?")}
                    className="navbar-menu-link px-0"
                    onClick={() => {
                      setIsOpened(false)
                      document.body.style.overflowY = "scroll"
                      setIsMenuOpened(false)
                    }}>
                    {label}
                  </Link>
                </li>
              ))} */}
            </ul>
          </div>
        ) : null}
      </OutsideClickHandler>
    </li>
  )
}

// DONE REVIEWING
const NavbarPages = function NavbarPages({setIsOpened}: INavbarProps): ReactElement {
  const {t, language} = useContext(Language)
  const [isMenuOpened, setIsMenuOpened] = useState<boolean>(false)

  const items = [
    {label: t("global.about-us"), path: "/about-us"},
    {label: t("global.how-jin-works"), path: "/how-jin-works"},
    {label: t("global.terms-of-use"), path: "/terms-of-use"},
    {label: t("global.privacy-policy"), path: "/policy"},
    {label: t("global.contact-us"), path: "/inquiries"}
  ]

  return (
    <li className="relative">
      <OutsideClickHandler onOutsideClick={() => setIsMenuOpened(false)}>
        <button
          type="button"
          className="navbar-link"
          onClick={() => setIsMenuOpened((previous) => !previous)}>
          {t("global.pages")}
          <ChevronDownIcon className="fill-none h-5 w-5 stroke-current" />
        </button>
        {isMenuOpened ? (
          <div className="navbar-menu">
            <ul
              className="py-3"
              style={{
                listStyle: "none",
                padding: "0px",
                margin: "0px",
                paddingInline: "20px",
                marginBlock: "20px"
              }}>
              {items.map(({label, path}) => (
                <li key={path}>
                  <Link
                    href={path}
                    className="navbar-menu-link"
                    onClick={() => {
                      setIsOpened(false)
                      document.body.style.overflowY = "scroll"
                      setIsMenuOpened(false)
                    }}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </OutsideClickHandler>
    </li>
  )
}

// DONE REVIEWING
const NavbarOpenToggle = function NavbarOpenToggle({setIsOpened}: INavbarProps): ReactElement {
  const {t} = useContext(Language)
  return (
    <button
      type="button"
      className="nav-btn label-uppercase my-flex !w-max gap-3 xl:hidden"
      onClick={() => {
        setIsOpened(true)
        document.body.style.overflowY = "hidden"
      }}>
      <Bars3BottomRightIcon strokeWidth={1.5} className="h-5 w-5 stroke-current" />
      {t("global.menu")}
    </button>
  )
}

// DONE REVIEWING
const NavbarCloseToggle = function NavbarCloseToggle({setIsOpened}: INavbarProps): ReactElement {
  const {token} = useContext(Auth)
  return (
    <div
      className="my-flex absolute top-5 block"
      style={{paddingRight: "2.25rem", justifyContent: "space-between"}}>
      {!token ? (
        <div className="my-flex auth-container-mobile">
          <NavbarBeforeAuth />
        </div>
      ) : null}
      {/* <div
        className={
          !token ? "my-flex auth-container-mobile !w-max" : "auth-container-mobile hidden"
        }>
        <NavbarBeforeAuth />
      </div> */}
      <button
        type="button"
        aria-label="Close Menu"
        className="label-uppercase my-transition !w-max hover:text-blue-700 xl:hidden"
        onClick={() => {
          setIsOpened(false)
          document.body.style.overflowY = "scroll"
        }}>
        <XMarkIcon strokeWidth={1.5} className="h-5 w-5 stroke-current" />
      </button>
    </div>
  )
}

const Navbar = function Navbar() {
  // const {t} = useContext(Language)
  const router = useRouter()

  const [isOpened, setIsOpened] = useState(false)
  const {token, user, ready, signOut} = useContext(Auth)
  // const {t, language} = useContext(Language)
  const {languages, language, setLanguage, t} = useContext(Language)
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
    <div className="my-flex-col mb-10 gap-3">
      <NavbarTop />
      <nav className="my-flex">
        <div className="my-flex my-container gap-10">
          <Link href="/" className="w-24">
            <Image
              src="/logo/logo-light.png"
              alt="Logo"
              fill
              className="!relative !inset-auto !w-max"
            />
          </Link>
          {/* <NavbarCategories /> */}
          <Link href="tutors" className="button button-white md:my-flex hidden !w-max gap-5">
            <MagnifyingGlassIcon strokeWidth={1.5} className="h-6 w-5 stroke-gray-300" />
            {t("global.search")}
          </Link>
          <div className="my-flex flex-1 !justify-end gap-5">
            <NavbarOpenToggle setIsOpened={setIsOpened} />
            <ul
              style={{
                listStyle: "none",
                padding: "0px",
                margin: "0px",
                paddingInline: "20px",
                alignItems: "center"
              }}
              className={[
                isOpened ? "translate-x-0 opacity-100" : "translate-x-full opacity-0",
                "my-flex my-transition fixed inset-0 z-50 transform flex-col gap-7 bg-white xl:static xl:z-10 xl:!flex xl:translate-x-0 xl:flex-row xl:!justify-end xl:bg-transparent xl:opacity-100"
              ].join(" ")}>
              <NavbarCloseToggle setIsOpened={setIsOpened} />

              {token && ready ? (
                <div className="block lg:hidden">
                  <NavbarAfterAuth user={user} signOut={signOut} />
                </div>
              ) : null}
              <li>
                <Link
                  href="/"
                  className="home-link navbar-link"
                  onClick={() => {
                    setIsOpened(false)
                    document.body.style.overflowY = "scroll"
                  }}>
                  {t("global.home")}
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="navbar-link"
                  onClick={() => {
                    setIsOpened(false)
                    document.body.style.overflowY = "scroll"
                  }}>
                  {t("global.courses")}
                </Link>
              </li>
              <NavbarClasses setIsOpened={setIsOpened} />
              <NavbarLibrary setIsOpened={setIsOpened} />
              <NavbarPages setIsOpened={setIsOpened} />

              <div className="currency-language-container mt-10" style={{width: "100%"}}>
                <div className="my-flex-col">
                  <label htmlFor="select-languages" className="label-uppercase sr-only mb-2">
                    {t("global.language")}
                  </label>
                  {language ? (
                    <select
                      id="select-languages"
                      defaultValue={language}
                      value={language}
                      className="input w-max leading-normal"
                      style={{width: "100%"}}
                      onChange={handleLanguageChange}>
                      {languages?.map(({id, name, shortname}) => (
                        <option key={id} value={shortname}>
                          {t(`languages.${name}`)}
                        </option>
                      ))}
                    </select>
                  ) : null}
                </div>
                <div className="my-flex-col mt-5">
                  <label htmlFor="select-currencies" className="label-uppercase sr-only mb-2">
                    {t("global.currency")}
                  </label>
                  {currencies ? (
                    <select
                      id="select-currencies"
                      defaultValue={currencies[0].id.toString()}
                      value={currency?.id}
                      className="input w-max uppercase leading-normal"
                      style={{width: "100%"}}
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
            </ul>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
