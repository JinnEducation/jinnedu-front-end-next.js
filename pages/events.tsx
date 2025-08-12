// DONE REVIEWING: GITHUB COMMIT
import {useContext} from "react"
import {Event, Section} from "../components"
import {Language} from "../stores/language"

const EventsPage = function EventsPage() {
  const {t} = useContext(Language)
  return (
    <Section title={t("global.popular-events") || ""}>
      <Event.EventList doFilter />
    </Section>
  )
}

export default EventsPage
