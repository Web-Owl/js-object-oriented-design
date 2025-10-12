// const proxy = new Proxy(target, handler)

// Количество пользователей в разных странах
const usersCountByCountry = {}

const handlers = {
  get: (target, prop) => {
    // in проверяет наличие свойства по всей цепочке прототипов
    // В случае Proxy это правильнее чем _.has
    if (prop in target) {
      return target[prop]
    }

    return 0
  },
}

// obj – обернул исходный объект
const obj = new Proxy(usersCountByCountry, handlers)

obj.russia // 0
obj.russia += 1 // 1
obj.usa // 0

console.log(usersCountByCountry);

const student = {
  name: 'Roman',
  age: 23,
  program: 'js-frontend',
}

const rewrite = new Proxy(student, {
  set: (target, prop, value) => {
    // если свойство есть в объекте, proxy позволяет нам его переписать
    if (prop in target) {
      target[prop] = value
      // при успешной записи, метод set() должен вернуть true
      return true
    }
    else {
      // если свойства нет в объекте, то выбросится ошибка, либо можем вернуть false
      throw new Error(`Cannot rewrite non-existed property '${prop}'`)
    }
  },
})

// Если попытаться изменить несуществующее свойство, то выдаст ошибку:
try {
  rewrite.country = 'Russia'
} catch(e){
  console.log(e);
}
// Error: Cannot rewrite non-existed property 'country'

// Если свойство уже есть, то ошибки не будет:
rewrite.name = 'Alexandr'

console.log(student)
// => { name: 'Alexandr', age: 23, program: 'js-frontend' }
