import normalize from './solution.js';

const countries = [
  { name: 'istanbul', country: 'turkey' },
  { name: 'Moscow ', country: ' Russia' },
  { name: 'iStanbul', country: 'tUrkey' },
  { name: 'antalia', country: 'turkeY ' },
  { name: 'samarA', country: '  ruSsiA' },
  { name: 'Miami', country: 'usa' },
];

normalize(countries);
// {
//   russia: [
//     'moscow',
//     'samara',
//   ],
//   usa: [
//     'miami',
//   ],
// }