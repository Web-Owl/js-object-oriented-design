if (data.email === '') {
  errors.push('емейл пустой')
}

// гипотетическая функция проверки формата
if (!hasEmailFormat(data.email)) {
  errors.push('емейл имеет неверный формат')
}

import * as yup from 'yup'

const schema = yup.string().required().email()

schema.validateSync('') // ValidationError: this is a required field
schema.validateSync('wrongemail') // ValidationError: this must be a valid email
schema.validateSync('support@hexlet.io') // возвращает само значение

// методы positive() и integer() есть только у number
const schema1 = yup.number().required().positive().integer()

// массив должен содержать от 5 до 10 элементов
const schema2 = yup.array().min(5).max(10)

// Замена идет только для данной схемы
const schema3 = yup.string().required('Пусто!')

const schema4 = yup.string().required() // здесь будет значение по умолчанию

// А что делать в ситуации, когда мы работаем с объектом, у которого каждое свойство имеет свои собственные проверки? Yup решает эту задачу очень элегантно, через рекурсивное определение:

const schema5 = yup.object().shape({
  name: yup.string().required(),
  age: yup.number().required().positive().integer(),
  email: yup.string().email(),
  website: yup.string().url(),
  createdOn: yup.date().default(() => new Date()), // значение по умолчанию
})

const data = {
  name: 'jimmy',
  age: 24,
}
schema.validateSync(data)