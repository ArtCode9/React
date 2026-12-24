// importing section 

import * as def from './util/util.js';
import { fun2 } from './util/util.js';
import { sum as fun1 } from './util/util.js';
import { apiKey } from './util/util.js';


/* 
   also this tag :
      import * as def from './util/util.js';

   was import all exported from file as a object name `def`
*/
/* 
   ./   =  means in same folder
   ../  =  means go up folder
*/

// console.error(`Default is a :`, def);
// console.warn(fun2);
// console.warn(`⚠️ the sum of number : ${fun1(5,2)}`);
console.log(`The api key is :: ` + apiKey);
console.log(def.fun2);