// DONE REVIEWING: GITHUB COMMIT 🎉
import Image from "next/image"
import {useRouter} from "next/router"
import {useContext} from "react"
import {Section} from "../../components"
import client from "../../plugins/client"
import {Currency} from "../../stores/currency"
import {Language} from "../../stores/language"

const CheckoutPage = function CheckoutPage() {
  const router = useRouter()
  const {id, price} = router.query
  const {t} = useContext(Language)
  const {currency, exchange, balance, getBalance} = useContext(Currency)

  const handleButtonClick = async function handleButtonClick() {
    client(`https://jinntest.jinnedu.com/server/api/wallet/checkout/${id}`, {
      method: "POST"
    })
      ?.then(() => {
        getBalance()
        router.push("/checkout-response/checkout/success")
      })
      .catch(() => router.push("/checkout-response/checkout/failed"))
  }

  return (
    <Section>
      <div className="my-flex mx-auto max-w-lg flex-col">
        <Image
          src="/checkout.png"
          alt="Checkout Illustration"
          fill
          className="!static mb-3 max-w-xs"
        />
        <h3 className="heading-3 mb-2">{t("global.complete-checkout")}</h3>
        <div className="label card-gray-50 mb-3">
          {t("global.your-wallet")}:{" "}
          <span className="font-semi-bold text-blue-700">
            {exchange ? balance.balance * exchange : null}
          </span>{" "}
          {currency?.name.toUpperCase()} - {t("global.checkout-price")}:{" "}
          <span className="font-semi-bold text-blue-700">
            {exchange ? Number(price) * exchange : null}
          </span>{" "}
          {currency?.name.toUpperCase()}
        </div>
        <p className="body-sm mb-5 text-center">
          {t("global.your-current-balance")}{" "}
          <strong>{exchange ? balance.balance * exchange : null}</strong>,{" "}
          {t("complete-checkout-discount")}{" "}
          <strong>{exchange ? Number(price) * exchange : null}</strong>{" "}
          {t("global.sure-about-process")}:
        </p>
        <button type="button" className="button button-primary" onClick={handleButtonClick}>
          {t("global.complete-checkout")}
        </button>
      </div>
    </Section>
  )
}

export default CheckoutPage
