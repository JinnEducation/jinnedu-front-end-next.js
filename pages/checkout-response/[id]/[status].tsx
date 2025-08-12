// DONE REVIEWING: GITHUB COMMIT
import {useRouter} from "next/router"
import {useContext, useEffect} from "react"
import {Section, State} from "../../../components"
import client from "../../../plugins/client"
import {Language} from "../../../stores/language"

const CheckoutResponsePage = function CheckoutResponsePage() {
  const router = useRouter()
  const {id, status} = router.query
  useEffect(() => {
    if (id && id !== "checkout" && status) {
      const URL = `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/server/api/front/payment-response/${id}/${status}`
      client(URL)?.then((response) => response)
    }
  }, [id, status])

  const {t} = useContext(Language)

  return (
    <Section>
      {status === "success" ? (
        <State
          image="/success.png"
          title={t("global.checkout-success") || ""}
          description={t("checkout-success-p") || ""}
        />
      ) : (
        <State
          image="/fail.png"
          title={t("global.checkout-failed") || ""}
          description={t("global.checkout-failed-p") || ""}
        />
      )}
    </Section>
  )
}

export default CheckoutResponsePage
