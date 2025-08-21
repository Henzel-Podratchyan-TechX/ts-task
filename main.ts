// Step 3: Create a main.ts file where you import and use the functions from math.ts and utils.ts.

import * as math from './math';
import * as utils from './utils';

// from math.ts
console.log(math.add(1, 2));
console.log(math.subtract(5, 2));
console.log(math.multiply(2, 3));
console.log(math.divide(8, 4));
console.log(math.square(5));
console.log(math.power(2, 3));
console.log(math.root(16, 2));

// from utils.ts
console.log(utils.capitalize('hello'));
console.log(utils.toLowerCase('HELLO'));
console.log(utils.reverseString('hello'));
utils.logMessage('This is a message');
utils.logError('This is an error');
