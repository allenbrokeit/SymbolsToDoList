const formatDate = (date) => {
  const y = date.getFullYear()
  const m = (date.getMonth() + 1).toString().padStart(2, '0')
  const d = date.getDate().toString().padStart(2, '0')
  return `${y}-${m}-${d}`
}

export const getCalendarDays = function getCalendarDays(currentMonthDate) {
  const date = new Date(currentMonthDate)
  const month = date.getMonth()
  const year = date.getFullYear()

  // First day of the month
  const firstDayOfMonth = new Date(year, month, 1)
  // Day of the week of the first day (0-6)
  const firstDayOfWeek = firstDayOfMonth.getDay()

  // Last day of the month
  const lastDayOfMonth = new Date(year, month + 1, 0)

  const days = []

  // Add days from the previous month to fill the first row
  const prevMonthLastDay = new Date(year, month, 0).getDate()
  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
    const d = prevMonthLastDay - i
    const m = month === 0 ? 11 : month - 1
    const y = month === 0 ? year - 1 : year
    const dateObj = new Date(y, m, d)
    days.push({
      day: d,
      month: m,
      year: y,
      isCurrentMonth: false,
      dateStr: formatDate(dateObj)
    })
  }

  // Add days of the current month
  for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
    const dateObj = new Date(year, month, i)
    days.push({
      day: i,
      month: month,
      year: year,
      isCurrentMonth: true,
      dateStr: formatDate(dateObj)
    })
  }

  // Add days from the next month to fill 42 cells (6 rows)
  const remainingCells = 42 - days.length
  for (let i = 1; i <= remainingCells; i++) {
    const m = month === 11 ? 0 : month + 1
    const y = month === 11 ? year + 1 : year
    const dateObj = new Date(y, m, i)
    days.push({
      day: i,
      month: m,
      year: y,
      isCurrentMonth: false,
      dateStr: formatDate(dateObj)
    })
  }

  return days
}

export const getMonthName = function getMonthName(date) {
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return monthNames[new Date(date).getMonth()];
}

export const getYear = function getYear(date) {
  return new Date(date).getFullYear();
}
