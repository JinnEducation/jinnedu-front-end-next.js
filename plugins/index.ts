// DONE REVIEWING: GITHUB COMMIT
export const filterStringFromHTML = function filterStringFromHTML(string: string | undefined) {
  let stringFiltered: string[] = []
  if (string)
    stringFiltered = string
      .replace(/(<([^>]+)>)/gi, "[caps]")
      .split("[caps]")
      .filter((element) => element !== "")
  return stringFiltered
}

export const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
export const createDate = function createDate(date: string): string {
  const dateReturned: string[] = new Date(date)
    .toLocaleString("default", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    })
    .replace("AM", "")
    .replace("PM", "")
    .replaceAll("/", "-")
    .replaceAll(",", "")
    .trim()
    .split(" ")

  const first = dateReturned[0].split("-")
  const second = dateReturned[1]
  const dateFinal: string = [[first[2], first[0], first[1]].join("-"), second].join(" ")
  return dateFinal
}

export const createDateDay = function createDateDay(date: string): string {
  const day = new Date(date).toLocaleDateString("default", {
    day: "2-digit"
  })
  return day
}
