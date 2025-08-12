// DONE REVIEWING: GITHUB COMMIT ☠️
import {useContext} from "react"
import {Course, Section} from "../../components"
import {Language} from "../../stores/language"

const GroupClassesList = function GroupClassesList() {
  const {t} = useContext(Language)
  return (
    <Section title={t("global.group-classes-popular") || ""}>
      <Course.GroupClassList filterable />
    </Section>
  )
}

export default GroupClassesList
