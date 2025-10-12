class User {
  constructor(id, name) {
    this.id = id
    this.name = name
  }

  equals(user) {
    return this.id === user.id
  }
}

// С точки зрения нашей системы это один и тот же пользователь
// С точки зрения js – разные объекты
const user1 = new User(3, 'mike')
const user2 = new User(3, 'mike')

const user3 = new User(1, 'mike')

user1.equals(user2) // true
user1.equals(user3) // false


// Объекты-Значения (value objects)
import { URL } from 'url'

const url = new URL('/courses?page=2', 'https://ru.hexlet.io')
url.host // 'ru.hexlet.io'
url.pathname // '/courses'
url.searchParams.get('page') // '2'

// Встраиваемые объекты (embedded objects)

// Поиск из базы по идентификатору
// Гипотетический код
const user = User.find(5)

user.street // 'lenina'
user.zipcode // 432111
user.house // 10

class User {
  // Где-то здесь конструктор и другие методы

  getFullAddress() {
    return `${this.street}, ${this.house}, ${this.zipcode}`
  }
}

user.getFullAddress()

class Address {
  constructor(street, house, zipcode) {
    this.street = street
    this.house = house
    this.zipcode = zipcode
  }

  toString() {
    return `${this.street}, ${this.house}, ${this.zipcode}`
  }
}

class User {
  // Где-то здесь конструктор и другие методы

  getAddress() {
    // Так как у нас объект-значение,
    // то можно не боясь создавать его любое количество раз,
    // но в случае необходимости можно этот процесс оптимизировать
    return new Address(this.street, this.house, this.zipcode)
  }
}

user.getAddress().toString()