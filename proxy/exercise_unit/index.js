import protect from './protect.js';

const user = {
  name: 'John',
  age: 25,
  password: 'secret',
};

const protectedProps = ['password'];

const protectedUser = protect(user, protectedProps);
protectedUser.name; // John
console.log(protectedUser.name);
protectedUser.age; // 25
console.log(protectedUser.age);
protectedUser.password; // Error: Access to 'password' is restricted
console.log(protectedUser.password);

protectedUser.name = 'Jane'; // установит значение 'Jane' в свойство 'name'
console.log(protectedUser.name);
protectedUser.password = 'newPassword'; // Error: Access to 'password' is restricted