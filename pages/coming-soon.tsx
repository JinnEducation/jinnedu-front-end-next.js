// DONE REVIEWING: GITHUB COMMIT
import Link from "next/link"
import {Fragment, useContext} from "react"
import {Section, State} from "../components"
import {Language} from "../stores/language"

const ComingSoonPage = function ComingSoonPage() {
  const {t} = useContext(Language)
  return (
    <Section>
      <State
        image="/coming-soon.png"
        title={t("global.coming-soon") || ""}
        description={
          <Fragment>
            {t("global.coming-soon-p")}{" "}
            <Link href="/" className="font-semi-bold text-blue-700">
              {t("global.home")}
            </Link>{" "}
            {t("global.page")}
          </Fragment>
        }
      />
    </Section>
  )
}

export default ComingSoonPage
