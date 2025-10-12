import { getCurrentTime } from 'dateTimeLib'

const currentTime = getCurrentTime()
console.log(currentTime) // => 2023-04-14T20:13:40.432+05:00

import { DateTime } from 'luxon'

console.log(DateTime.now().toISO()) // => 2023-04-14T20:13:40.432+05:00
console.log(DateTime.now().toFormat('MMMM dd, yyyy')) // => April 14, 2023

import { DateTime } from 'luxon'

const dateTime = new DateTime({ zoneName: 'Asia/Singapore', valid: true })
console.log(dateTime.toISO()) // => 2023-04-14T20:13:40.442+05:00

import Reporter from './Reporter.js'
// Делать ли Reporter абстракцией данных (то есть объектом, описывающим конкретный отчет)
// или нет, это большой вопрос.
// По умолчанию так делать не стоит, иначе весь код превратится
// в бесполезное (new Reporter('path/to/file'))->generate()
const reporter = new Reporter()
const report = reporter.generate('/path/to/report')

import fs from 'fs'
import Reporter from './Reporter.js'

const reporter = new Reporter()
const data = fs.readFileSync('/path/to/report')
const report = reporter.generate(data)