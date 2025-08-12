// DONE REVIEWING: GITHUB COMMIT ☠️
import {
  Dispatch,
  ReactElement,
  SetStateAction,
  createContext,
  useCallback,
  useMemo,
  useState
} from "react"
/* eslint-disable no-unused-vars */

const origin =
  process.env.NODE_ENV === "development"
    ? "http://192.168.111.1:5173/me/"
    : process.env.NODE_ENV === "production"
    ? "https://jinntest.jinnedu.com/me/"
    : "https://jinntest.jinnedu.com/me/"

interface IDashboard {
  modalSource: string | null
  updateModalSource: (source: string | null) => void
  dashboardSource: string
  updateDashboardSource: (source: string) => void
  dashboardModal: boolean
  updateDashboardModal: (isOpen: boolean) => void
  dashboardModalSize: string
  setDashboardModalSize: Dispatch<SetStateAction<string>>
}

export const Dashboard = createContext({
  modalSource: null,
  dashboardSource: `${origin}/${["dashboard", ["v", Date.now()].join("=")].join("?")}`,
  dashboardModal: false,
  dashboardModalSize: "default",
  setDashboardModalSize: (size: string) => {}
} as IDashboard)

interface IDashboardProvider {
  children: ReactElement
}

export const DashboardProvider = function DashboardProvider({
  children
}: IDashboardProvider): ReactElement {
  const [modalSource, setModalSource] = useState<string | null>(null)

  const [dashboardSource, setDashboardSource] = useState<string>(
    `${origin}/${["dashboard", ["v", Date.now()].join("=")].join("?")}`
  )

  const [dashboardModal, setDashboardModal] = useState(false)
  const [dashboardModalSize, setDashboardModalSize] = useState("default")

  const updateModalSource = useCallback((source: string | null) => {
    if (!source) {
      setModalSource(null)
    } else if (source === "auth/sign-in") {
      setModalSource(`${origin}${["auth/sign-in", ["v", Date.now()].join("=")].join("?")}`)
    } else if (source === "auth/sign-up") {
      // Fixed the typo 'sign-sign-up' to 'sign-up'
      setModalSource(`${origin}${["auth/sign-up", ["v", Date.now()].join("=")].join("?")}`)
    } else {
      setModalSource(`${origin}/${[source, ["v", Date.now()].join("=")].join("?")}`)
    }
  }, [])

  const updateDashboardSource = useCallback((source: string) => {
    if (!source)
      setDashboardSource(`${origin}/${["dashboard", ["v", Date.now()].join("=")].join("?")}`)
    else setDashboardSource(`${origin}/${[source, ["v", Date.now()].join("=")].join("?")}`)
  }, [])

  const updateDashboardModal = useCallback((isOpen: boolean) => {
    if (isOpen) {
      document.body.style.height = "100vh"
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.height = "initial"
      document.body.style.overflow = "scroll"
    }

    setDashboardModal(isOpen)
  }, [])

  const value = useMemo(
    () => ({
      modalSource,
      updateModalSource,
      dashboardSource,
      updateDashboardSource,
      dashboardModal,
      updateDashboardModal,
      dashboardModalSize,
      setDashboardModalSize
    }),
    [
      modalSource,
      updateModalSource,
      dashboardSource,
      updateDashboardSource,
      dashboardModal,
      updateDashboardModal,
      dashboardModalSize,
      setDashboardModalSize
    ]
  )

  return <Dashboard.Provider value={value}>{children}</Dashboard.Provider>
}
// function elseif(arg0: boolean) {
//   throw new Error("Function not implemented.")
// }
