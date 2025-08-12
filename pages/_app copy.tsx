// DONE REVIEWING: GITHUB COMMIT 🥳
import type {AppProps} from "next/app"
import {ReactNode, useContext, useEffect, useState} from "react"
import {Footer, Navbar, Spinner} from "../components"
import {AuthProvider} from "../stores/auth"
import {Currency, CurrencyProvider} from "../stores/currency"
import {Language, LanguageProvider} from "../stores/language"
import "../styles/globals.css" // Stupid thing I did before

interface IWrapperProps {
  children: ReactNode
}

const Wrapper = function Wrapper({children}: IWrapperProps) {
  const {langid, languages, languagesError, locales, localesError} = useContext(Language)
  const {currencies, currenciesError} = useContext(Currency)
  const [isRendering, setIsRendering] = useState<boolean>(false)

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
      id = setTimeout(() => setIsRendering(true), 1500)
    }

    return () => {
      if (id) clearTimeout(id)
    }
  }, [languages, languagesError, locales, localesError, currencies, currenciesError])

  return (
    <div
      className={[
        "my-flex-col h-full min-h-screen",
        isRendering ? "!items-stretch" : "!justify-center",
        langid === 2 ? "!font-tajawal" : ""
      ].join(" ")}>
      {isRendering ? (
        <div className="my-flex-col h-full min-h-screen !items-stretch">{children}</div>
      ) : (
        <Spinner />
      )}
    </div>
  )
}

const MyApp = function MyApp({Component, pageProps}: AppProps) {
  return (
    <LanguageProvider>
      <AuthProvider>
        <CurrencyProvider>
          <Wrapper>
            <Navbar />
            <Component {...pageProps} />
            <Footer />
          </Wrapper>
        </CurrencyProvider>
      </AuthProvider>
    </LanguageProvider>
  )
}

export default MyApp
