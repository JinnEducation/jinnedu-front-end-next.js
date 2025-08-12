// DONE REVIEWING: GITHUB COMMIT
import {useContext} from "react"
import {Category, Section} from "../components"
import {Language} from "../stores/language"

const CategoriesPage = function CategoriesPage() {
  const {t} = useContext(Language)
  return (
    <Section title={t("global.categories-popular") || ""}>
      <Category.CategoryList />
    </Section>
  )
}

export default CategoriesPage
