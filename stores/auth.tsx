// DONE REVIEWING: GITHUB COMMIT ☠️
import {useRouter} from "next/router"
import {ReactElement, createContext, useCallback, useEffect, useMemo, useState} from "react"
import {User} from "../types"

interface IAuth {
  token: string | null
  user: User | null
  // eslint-disable-next-line no-unused-vars
  signIn: (token: string | null) => void
  signOut: () => void
  ready: boolean
}

export const Auth = createContext({
  token: null,
  user: null,
  signIn: () => {},
  signOut: () => {},
  ready: false
} as IAuth)

interface IAuthProvider {
  children: ReactElement
}

export const AuthProvider = function AuthProvider({children}: IAuthProvider): ReactElement {
  const router = useRouter()
  const [token, setToken] = useState<string | null>(null)
  const [ready, setReady] = useState<boolean>(false)
  const [user, setUser] = useState<User | null>(null)

  const signIn = useCallback((tokenPassed: string | null) => {
    if (tokenPassed) {
      localStorage.setItem("TOKEN", tokenPassed)
      setToken(tokenPassed)
    }

    setReady(true)
  }, [])

  const signOut = useCallback(() => {
    localStorage.removeItem("TOKEN")
    localStorage.removeItem("user")
    setToken(null)
    router.push("/")
  }, [router])

  useEffect(() => {
    if (typeof window !== "undefined") {
      const tokenStored = localStorage.getItem("TOKEN")
      const userStored = localStorage.getItem("user")
      if (tokenStored) signIn(tokenStored)
      else signIn(null)

      if (userStored) setUser(JSON.parse(userStored)?.user)
      else setUser(null)
      setReady(true)
    }
  }, [signIn])

  const value = useMemo(
    () => ({token, user, signIn, signOut, ready} as IAuth),
    [token, user, signIn, signOut, ready]
  )
  return <Auth.Provider value={value}>{children}</Auth.Provider>
}
