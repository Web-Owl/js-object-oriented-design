import eachDayOfInterval from 'date-fns/eachDayOfInterval'
import format from 'date-fns/format'
import has from 'lodash/has.js'

// BEGIN (write your solution here)
const buildRange = (dates, beginDate, endDate) => {
  const result = []
  const range = eachDayOfInterval({
    start: new Date(beginDate),
    end: new Date(endDate)
  })

  for (const timeStamp of range) {
    const item = {}
    const formatedTimerStamp = format(new Date(timeStamp), 'dd.MM.yyyy')
    const filteredDate = dates
      .filter(date => date.date === formatedTimerStamp)
      .map(date => date.value)
    item.value = filteredDate.length > 0 ? filteredDate.at(0) : 0

    item.date = formatedTimerStamp

    result.push(item)
  }

  return result
}

export default buildRange
// END


// teacher
const buildRange = (dates, start, end) => {
  const valuesByDate = dates.reduce((acc, { value, date }) => ({ ...acc, [date]: value }), {})
  const period = eachDayOfInterval({ start: new Date(start), end: new Date(end) })
  return period.map((date) => {
    const formattedDate = format(date, 'dd.MM.yyyy')
    const value = has(valuesByDate, formattedDate) ? valuesByDate[formattedDate] : 0
    return { value, date: formattedDate }
  })
}

export default buildRange