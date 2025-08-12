import React from "react"

const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
const timeSlots = ["morning", "afternoon", "evening", "night"]

// Mapping for abbreviated day names
const dayAbbreviations = {
  monday: "M",
  tuesday: "T",
  wednesday: "W",
  thursday: "Th",
  friday: "F",
  saturday: "S",
  sunday: "Su"
}
// Mapping for abbreviated time slots
const timeSlotAbbreviations = {
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
  night: "Night"
}

const timeAbbreviations = {
  morning: "6AM - 12AM",
  afternoon: "6AM - 12AM",
  evening: "6AM - 12AM",
  night: "6AM - 12AM"
}
function CalendarGrid({calendar = {}}) {
  const defaultCalendar = {
    monday: {morning: false, afternoon: false, evening: false, night: false},
    tuesday: {morning: false, afternoon: false, evening: false, night: false},
    wednesday: {morning: false, afternoon: false, evening: false, night: false},
    thursday: {morning: false, afternoon: false, evening: false, night: false},
    friday: {morning: false, afternoon: false, evening: false, night: false},
    saturday: {morning: false, afternoon: false, evening: false, night: false},
    sunday: {morning: false, afternoon: false, evening: false, night: false}
  }

  const safeCalendar = {...defaultCalendar, ...calendar}

  return (
    <div className="calendar-grid">
      {/* Header Row */}
      <div className="calendar-row header">
        <div className="calendar-cell" /> {/* Empty top-left corner */}
        {daysOfWeek.map((day) => (
          <div key={day} className="calendar-cell">
            {dayAbbreviations[day]} {/* Use the abbreviation here */}
          </div>
        ))}
      </div>

      {/* Time Slot Rows */}
      {timeSlots.map((slot) => (
        <div key={slot} className="calendar-row">
          <div className="calendar-cell time-slot-header">
            <span>{timeSlotAbbreviations[slot]}</span>
            <span>{timeAbbreviations[slot]}</span>
          </div>
          {daysOfWeek.map((day) => (
            <div
              key={`${day}-${slot}`}
              className={`calendar-cell ${
                safeCalendar[day.toLowerCase()][slot.toLowerCase()] ? "available" : "unavailable"
              }`}>
              {/* {safeCalendar[day.toLowerCase()][slot.toLowerCase()] ? "✔️" : "✖️"} */}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}

export default CalendarGrid
