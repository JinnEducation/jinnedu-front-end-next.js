// DONE REVIEWING: GITHUB COMMIT ♾️
import {Fragment, useContext} from "react"
import {HeaderFilter, Section, Tutor} from "../../components"
import {Language} from "../../stores/language"

const TutorsPage = function TutorsPage() {
  const {t} = useContext(Language)

  return (
    <Fragment>
      <HeaderFilter />
      <Section title={t("global.tutors") || ""}>
        <Tutor.TutorList small={false} doFilter />
      </Section>
    </Fragment>
  )
}

export default TutorsPage
