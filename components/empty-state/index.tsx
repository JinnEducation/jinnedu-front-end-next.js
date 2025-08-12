// DONE REVIEWING: GITHUB COMMIT
import {useContext} from "react"
import {State} from ".."
import {Language} from "../../stores/language"

const EmptyState = function EmptyState() {
  const {t} = useContext(Language)
  return (
    <State
      image="/empty-state.png"
      title={t("global.no-data-title") || ""}
      description={t("global.no-data-description") || ""}
    />
  )
}

export default EmptyState
