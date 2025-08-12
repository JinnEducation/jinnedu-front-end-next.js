// DONE REVIEWING: GITHUB COMMIT 🛠️
import {
  Dispatch,
  ReactElement,
  SetStateAction,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react"
import useFetch from "../hooks/use-fetch"
import client from "../plugins/client"
// eslint-disable-next-line import/no-cycle
import {IConstantAPI, IResponseAPI, IResponseSingleAPI} from "../types"
import {Auth} from "./auth"

/* eslint no-unused-vars: "off" */
export interface ICurrency {
  currencies: IConstantAPI[] | null
  currenciesError: Error | undefined
  currency: IConstantAPI | null
  setCurrency: Dispatch<SetStateAction<IConstantAPI | null>>
  exchange: number | null
  balance: {
    balance: number
    group_class_count: number
    our_course_count: number
    private_lesson_count: number
  }
  getBalance: () => void
}

export const Currency = createContext({
  currencies: null,
  currency: null,
  setCurrency: (currency: IConstantAPI) => {},
  exchange: null,
  balance: {
    balance: 0,
    group_class_count: 0,
    our_course_count: 0,
    private_lesson_count: 0
  },
  getBalance: () => {}
} as ICurrency)

interface ICurrencyProvider {
  children: ReactElement
}

export const CurrencyProvider = function CurrencyProvider({
  children
}: ICurrencyProvider): ReactElement {
  const {ready, token} = useContext(Auth)
  const [currencies, setCurrencies] = useState<IConstantAPI[] | null>(null)
  const [currency, setCurrency] = useState<IConstantAPI | null>(null)
  const [exchange, setExchange] = useState<number | null>(null)
  const [balance, setBalance] = useState<{
    balance: number
    group_class_count: number
    our_course_count: number
    private_lesson_count: number
  }>({balance: 0, group_class_count: 0, our_course_count: 0, private_lesson_count: 0})
  const {data: currenciesData, error: currenciesError} = useFetch<IResponseAPI<IConstantAPI>>(
    "/front/constants/currencies"
  )

  const {data: exchangeData} = useFetch<IResponseSingleAPI<{exchange: number}>>(
    currency?.id ? `/front/latest-currency-exchange/${currency.id}` : ""
  )

  const getBalance = useCallback(() => {
    client("/wallet/balance")?.then((response) => setBalance(response))
  }, [])

  useEffect(() => {
    if (currenciesData) {
      setCurrencies(currenciesData.result.data)
      setCurrency(currenciesData.result.data[0])
    }
  }, [currenciesData])

  useEffect(() => {
    if (exchangeData) {
      setExchange(exchangeData.result.exchange)
    }
  }, [exchangeData])

  useEffect(() => {
    if (ready) if (token) getBalance()
  }, [ready, token, getBalance])

  const value = useMemo(
    () =>
      ({
        currencies,
        currenciesError,
        currency,
        setCurrency,
        exchange,
        balance,
        getBalance
      } as ICurrency),
    [currencies, currenciesError, currency, setCurrency, exchange, balance, getBalance]
  )

  return <Currency.Provider value={value}>{children}</Currency.Provider>
}
