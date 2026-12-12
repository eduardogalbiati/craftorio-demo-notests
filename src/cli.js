import { greet } from './greet.js';
console.log(greet(process.argv[2] || 'mundo', new Date().getHours()));
