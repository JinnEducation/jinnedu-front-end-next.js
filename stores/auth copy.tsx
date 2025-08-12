// DONE REVIEWING: GITHUB COMMIT ☠️
import {useRouter} from "next/router"
import {ReactElement, createContext, useCallback, useEffect, useMemo, useState} from "react"
import {User} from "../types"

interface IAuth {
  token: string | null
  user: User | null
  signOut: () => void
  ready: boolean
}

export const Auth = createContext({
  token: null,
  user: null,
  signOut: () => {},
  ready: false
} as IAuth)

interface IAuthProvider {
  children: ReactElement
}

export const AuthProvider = function AuthProvider({children}: IAuthProvider): ReactElement {
  const router = useRouter()
  const [token, setToken] = useState<string | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState<boolean>(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const tokenStored = localStorage.getItem("TOKEN")
      const userStored = localStorage.getItem("user")
      if (tokenStored) setToken(tokenStored)
      else setToken(null)

      if (userStored) setUser(JSON.parse(userStored)?.user)
      else setUser(null)

      setReady(true)
    }
  }, [])

  const signOut = useCallback(() => {
    localStorage.removeItem("TOKEN")
    localStorage.removeItem("user")
    setToken(null)
    setUser(null)
    router.push("/")
  }, [router])

  const value = useMemo(
    () => ({token, user, signOut, ready} as IAuth),
    [token, user, signOut, ready]
  )
  return <Auth.Provider value={value}>{children}</Auth.Provider>
}
