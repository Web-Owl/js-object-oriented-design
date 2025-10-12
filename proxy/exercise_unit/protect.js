// BEGIN (write your solution here)
export default function protect(obj, props) {
  return new Proxy(obj, {
    get: (target, prop) => {
      if (props.includes(prop)) {
        throw new Error(`Error: Assess to ${prop} is restricted`)
      }
      if (prop in target) {
        return target[prop]
      }

      return 0
    },
    set: (target, prop, value) => {
      if (props.includes(prop)) {
        throw new Error(`Error: Assess to ${prop} is restricted`)
      }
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
}
// END

// teacher

const validateProperty = (prop, protectedProps) => {
  if (protectedProps.includes(prop)) {
    throw new Error(`Access to '${prop}' is restricted`)
  }
}

const protect = (obj, protectedProps) => new Proxy(obj, {
  get(target, prop) {
    validateProperty(prop, protectedProps)
    return target[prop]
  },

  set(target, prop, value) {
    validateProperty(prop, protectedProps)
    target[prop] = value
    return true
  },
})

export default protect