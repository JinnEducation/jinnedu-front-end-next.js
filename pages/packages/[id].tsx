// DONE REVIEWING: GITHUB COMMIT
import {useContext} from "react"
import {useRouter} from "next/router"
import {CheckBadgeIcon} from "@heroicons/react/24/solid"
import {Spinner} from "../../components"
import useFetch from "../../hooks/use-fetch"
import {IContentAPI, IResponseSingleAPI} from "../../types"
import {Language} from "../../stores/language"
import client from "../../plugins/client"
import {Auth} from "../../stores/auth"
import {Currency} from "../../stores/currency"

const PackagePage = function PackagePage() {
  const router = useRouter()
  const {id} = router.query
  const auth = useContext(Auth)
  const {currency, exchange} = useContext(Currency)
  const handleOrderPackage = function handleOrderPackage(packageId: number) {
    if (auth.ready)
      if (!auth.token)
        window.location.assign(
          [
            `${process.env.NEXT_PUBLIC_SERVER_BASE_URL}/me/auth/sign-in`,
            ["back", window.location.pathname].join("=")
          ].join("?")
        )
      else {
        client(
          [`/front/orders/package/${packageId}`, ["currency_id", currency?.id].join("=")].join("?"),
          {method: "POST"}
        )?.then((response) => {
          const path = [
            `/checkout/${response.result.id}`,
            ["price", Number(response.result.price)].join("=")
          ].join("?")

          router.push(path)
        })
      }
  }
  const url = id ? `/front/contents/packages/${id}` : ""
  const {data} = useFetch<IResponseSingleAPI<IContentAPI>>(url)
  const {langid, t} = useContext(Language)
  return (
    <div className="mb-10 pb-10">
      <div className="my-container">
        {data ? (
          <div className="card-white">
            <div className="package-head">
              <h3 className="heading-3 mb-1">
                {data.result.langs.find((lang) => Number(lang.language_id) === langid)?.title}
              </h3>
              <span
                className="leading-none"
                style={{
                  fontSize: "1.250rem",
                  fontWeight: "600",
                  lineHeight: "1",
                  color: "rgb(17 24 39 / var(--tw-text-opacity))"
                }}>
                <span
                  className="text-blue-700"
                  style={{
                    fontSize: "2.125rem"
                  }}>
                  {Number(exchange ? data.result.package?.price * exchange : null)}
                </span>{" "}
                {currency?.name.toUpperCase()}
              </span>
            </div>

            <div
              dangerouslySetInnerHTML={{
                __html:
                  data.result.langs?.find((lang) => Number(lang.language_id) === langid)
                    ?.description || ""
              }}
            />
            {/* <hr className="my-5 w-full border border-gray-100" />
            <ul className="my-flex-col mb-7 gap-1">
              <li className="label my-flex !w-max gap-2 leading-none">
                <CheckBadgeIcon className="h-5 w-5 shrink-0 text-blue-700" />
                <span>{data.result.package?.group_class_count}</span> {t("global.group-classes")}
              </li>
              <li className="label my-flex !w-max gap-2 leading-none">
                <CheckBadgeIcon className="h-5 w-5 shrink-0 text-blue-700" />
                <span>{data.result.package?.private_lesson_count}</span>
                {t("global.private-lessons")}
              </li>
            </ul> */}
            <div className="my-flex m-5 justify-center">
              <button
                type="button"
                className="button package-button mt-auto"
                onClick={() => handleOrderPackage(data.result.id)}>
                {t("global.order-package")}
              </button>
            </div>
          </div>
        ) : (
          <Spinner />
        )}
      </div>
    </div>
  )
}

export default PackagePage
