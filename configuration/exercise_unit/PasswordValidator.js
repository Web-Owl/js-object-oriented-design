const hasNumber = string => (string.search(/\d/) !== -1)

// BEGIN (write your solution here)
class PasswordValidator {
  errors = {}
  constructor({ containNumbers = true, minLength = 8 } = {}) {

    this.containNumbers = containNumbers
    this.minLength = minLength
  }
  validate(password) {
    this.errors = {}
    if (password.length < this.minLength) {
      this.errors.minLength = 'too small'
    }
    if (this.containNumbers) {
      if (!hasNumber(password)) {
        this.errors.containNumbers = 'should contain at least one number'
      }
    }
    return this.errors
  }
}

export default PasswordValidator
// END

// teacher

class PasswordValidator {
  constructor(options = {}) {
    const defaultOptions = {
      minLength: 8,
      containNumbers: true
    }
    this.options = {...defaultOptions, options}
  }
  validate(password) {
    const errors = {}

    if (password.length < this.options.minLength) {
      errors.minLength =  'too small'
    }

    if (this.options.containNumbers) {
      if (!hasNumber(password)) {
        errors.containNumbers = 'should contain at least one number'
      }
    }

    return errors
  }
}