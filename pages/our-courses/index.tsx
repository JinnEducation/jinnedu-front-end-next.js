// DONE REVIEWING: GITHUB COMMIT ⚛️
import {useContext} from "react"
import {Course, Section} from "../../components"
import {Language} from "../../stores/language"

const OurCoursesPage = function OurCoursesPage() {
  const {t} = useContext(Language)
  return (
    <Course.CourseList filterable />
    // <Section title={t("global.courses-popular") || ""}>
    // </Section>
  )
}

export default OurCoursesPage
