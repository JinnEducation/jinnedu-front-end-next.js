// DONE REVIEWING: GITHUB COMMIT 🎉
import Image from "next/image"
import {useRouter} from "next/router"
import {useContext, useState} from "react"
import {Section} from "../components"
import client from "../plugins/client"
import {Currency} from "../stores/currency"
import {Language} from "../stores/language"

const Wallet = function Wallet() {
  const router = useRouter()
  const {currency, exchange, balance} = useContext(Currency)
  const [amount, setAmount] = useState<number>(0)
  const [error, setError] = useState<boolean>(false)
  const {t} = useContext(Language)
  const handleWalletCheckout = async function handleWalletCheckout() {
    if (amount) {
      setError(false)
      client(
        [`/front/orders/top-up/${amount}`, ["currency_id", currency?.id].join("=")].join("?"),
        {method: "POST"}
      )
        ?.then((response) => {
          // window.location.assign(response.url)
        })
        .catch(() => router.push("/checkout-response/checkout/failed"))
    } else setError(true)
  }

  return (
    <Section>
      <div className="my-flex mx-auto max-w-lg flex-col">
        <Image src="/checkout.png" alt="Checkout" fill className="!static max-w-sm" />
        <h3 className="heading-3 mb-3">{t("global.complete-checkout")}</h3>
        <div className="label card-gray-50 mb-3 font-semi-bold text-gray-700">
          {t("global.your-wallet")}:{" "}
          <span className="text-blue-500">{exchange ? balance.balance * exchange : null}</span>{" "}
          {currency?.name.toUpperCase()}
        </div>
        <p className="body-sm mb-5 text-center">{t("global.your-wallet-p")}</p>
        <input
          type="number"
          placeholder={t("global.enter-water-amount") || ""}
          className="card-white label my-transition mb-2 w-full max-w-xs shrink border-gray-200 px-5 py-3 placeholder:text-gray-500/50"
          onChange={(event) => setAmount(Number(event.currentTarget.value))}
        />
        {error ? <p className="label text-red-700">{t("global.enter-valid-amount")}</p> : null}
        <button type="button" className="button button-primary mt-5" onClick={handleWalletCheckout}>
          {t("global.exchange-wallet")}
        </button>
      </div>
    </Section>
  )
}

export default Wallet
