/* jshint esversion: 6 */
import { 
  counter, 
  counterFactory, 
  myPow,
  myPrint, 
  myMax,
  list, 
  myMul, 
  myDouble, 
  myTriple 
} from './Main.js';

// Check how import works
console.log('Test Count:');
console.log(counter(10)); 
console.log(counter());  

console.log('Test counterFactory:');
console.log(counterFactory.value(123)); 
counterFactory.decrement();
counterFactory.decrement();
counterFactory.decrement();
console.log(counterFactory.value());

console.log('Test myPow:');
console.log(myPow(16, -2, myPrint));

console.log('Test myMax:');
console.log(myMax(list));

console.log('Test myDouble:');
console.log(myDouble(8));

console.log('Test myTriple:');
console.log(myTriple(8));

console.log('Test bind:');
console.log(myDouble(10));