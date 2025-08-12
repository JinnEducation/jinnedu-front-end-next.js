// DONE REVIEWING: GITHUB COMMIT
import {useContext} from "react"
import {Package, Section} from "../../components"
import {Language} from "../../stores/language"

const PackagesPage = function PackagesPage() {
  const {t} = useContext(Language)
  return (
    <Section
      title={t("global.packages-popular")?.toString()}
      action={{text: t("global.view-packages")?.toString() || "", path: "/packages"}}>
      <Package.PackageList doFilter />
    </Section>
  )
}

export default PackagesPage
