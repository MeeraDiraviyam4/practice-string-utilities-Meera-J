const { capitalize, reverse, contains } = require('./stringUtils');

// Test capitalize
//console.log(capitalize(''));      //""
console.log(capitalize('Hello'));  // "Hello"              
//console.log(capitalize(''));      //""

// Test reverse
console.log(reverse('Hello'));    // "olleH"
//console.log(reverse(''));        // ""


// Test contains
console.log(contains('JavaScript', 'Script')); // true
console.log(contains('JavaScript', 'script')); // false
console.log(contains('Test', ''));             // true
console.log(contains('Test'));                 // false