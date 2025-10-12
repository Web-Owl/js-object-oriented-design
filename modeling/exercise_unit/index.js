import Url from './Url.js'
const url = new Url('http://yandex.ru?key=value&key2=value2');
url.getScheme(); // 'http'
url.getHostName(); // 'yandex.ru'
console.log(url.getHostName());
url.getQueryParams();
// {
//   key: 'value',
//   key2: 'value2',
// };
url.getQueryParam('key'); // 'value'
console.log(url.getQueryParam('key'));
// // второй параметр - значение по умолчанию
// url.getQueryParam('key2', 'lala'); // 'value2'
url.getQueryParam('new', 'ehu'); // 'ehu'
// url.getQueryParam('new'); // null
url.equals(new Url('http://yandex.ru:80?key=value&key2=value2')); // true
url.equals(new Url('http://yandex.ru:80?key=value')); // false

console.log(url.equals(new Url('http://yandex.ru:80?key=value&key2=value2')))
console.log(url.equals(new Url('http://yandex.ru:80?key=value')))