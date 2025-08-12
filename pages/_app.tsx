import type {AppProps} from "next/app"
import {ReactNode, useContext, useEffect, useState} from "react"
import {Footer, Navbar, Spinner} from "../components"
import {AuthProvider} from "../stores/auth"
import {Currency, CurrencyProvider} from "../stores/currency"
import {DashboardProvider} from "../stores/dashboard"
import {Language, LanguageProvider} from "../stores/language"
import "../styles/globals.css" // Default import

interface IWrapperProps {
  children: ReactNode
}

const Wrapper = function Wrapper({children}: IWrapperProps) {
  const {langid, languages, language, languagesError, locales, localesError} = useContext(Language)
  const {currencies, currenciesError} = useContext(Currency)
  const isDataLoaded =
    languages && !languagesError && locales && !localesError && currencies && !currenciesError
  const [isRendering, setIsRendering] = useState(isDataLoaded)
  const [stylesLoaded, setStylesLoaded] = useState(false)

  useEffect(() => {
    let id: NodeJS.Timeout | null = null
    if (
      languages &&
      !languagesError &&
      locales &&
      !localesError &&
      currencies &&
      !currenciesError
    ) {
      setIsRendering((previous) => !previous)
      id = setTimeout(() => setIsRendering(true), 500)
    }

    return () => {
      if (id) clearTimeout(id)
    }
  }, [languages, languagesError, locales, localesError, currencies, currenciesError])

  useEffect(() => {
    setIsRendering(isDataLoaded)
  }, [isDataLoaded])

  useEffect(() => {
    const loadStyles = async () => {
      // Remove any existing style tags we've added
      document.querySelectorAll("style[data-language-style]").forEach((el) => el.remove())

      let styleModule
      if (language === "ar") {
        styleModule = await import("../styles/rtl.css")
      } else {
        styleModule = await import("../styles/globals.css")
      }

      // Create a new style tag and inject the CSS
      const styleTag = document.createElement("style")
      styleTag.setAttribute("data-language-style", "true")
      styleTag.innerHTML = styleModule.default
      document.head.appendChild(styleTag)

      setStylesLoaded(true)
    }

    loadStyles()
  }, [language])

  return (
    <div
      className={[
        "my-flex-col h-full min-h-screen",
        isRendering && stylesLoaded ? "!items-stretch" : "!justify-center",
        langid === 2 ? "!font-tajawal" : ""
      ].join(" ")}>
      {isRendering && stylesLoaded ? (
        <div className="my-flex-col h-full min-h-screen !items-stretch">{children}</div>
      ) : (
        <Spinner />
        // <div />
      )}
    </div>
  )
}

const MyApp = function MyApp({Component, pageProps}: AppProps) {
  return (
    <LanguageProvider>
      <DashboardProvider>
        <AuthProvider>
          <CurrencyProvider>
            <Wrapper>
              <Navbar />
              <Component {...pageProps} />
              <Footer />
            </Wrapper>
          </CurrencyProvider>
        </AuthProvider>
      </DashboardProvider>
    </LanguageProvider>
  )
}

export default MyApp
