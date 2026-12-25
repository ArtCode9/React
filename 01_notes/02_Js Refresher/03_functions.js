/**
 * function can call multiple time
 * 
 * function can have just one return
 * 
 * function can used for producing and returning value
 */

//  type 1_________________________________
function greet(){
   return `Function says HI!`;
}

// type 2 with parameter______________________________
function getPoint(player, p = 0){   // two parameter with one with default
   // console.log(player + ` at the last game get :` + p + ` point!!`);
   return `${player} at the last game get : ${p} point!!!`
}

//  type 3 arrow function   (anonymous functions)
// export default (userName , message ) => {
//    console.log('Hello');
//    return userName + message;
// }

// also we can store function in variable or constant
const point = getPoint('number 3', 234);

//calling function_________________________

// console.warn( greet() );
// console.warn( greet() );
// console.warn( greet() );
// console.log(getPoint('number 1', 89));
// getPoint('number 2');
// console.log(point);



/*🚨🚨🚨🚨
 When working with Arrow Functions, you have a couple of "syntax shortcuts" available.
 Most importantly, you should know about the following alternatives:
 1️⃣ Omitting parameter list parentheses
 If your arrow functions takes exactly one parameter, you may omit the wrapping parentheses.
 Instead of
   (userName) => { ... }
 you could write
   userName => { ... }
 
 📝Please note: 
 If your function takes no parameters, parentheses must not be omitted -
      () => { ... } 
 is the only correct form in that case.
 If your function takes more than one parameter, you also must not omit parentheses -
       userName, userAge => { ... } 
 would be invalid ((userName, userAge) => { ... } is correct)!
 2️⃣ Omitting function body curly braces
 If your arrow function contains no other logic but a return statement,
 you may omit the curly braces and the return keyword.
 Instead of
   number => { 
      return number * 3;
   }
 you could write
   number => number * 3;
 The following code would be invalid:

   number => return number * 3; // invalid because return keyword must also be omitted!
   number => if (number === 2) { return 5 }; // invalid because if statements can't be returned 

 3️⃣ Special case: Just returning an object
 If you go for the shorter alternative explained in 2) and you're trying to return a JavaScript object, 
 you may end up with the following, invalid code:

   number => { age: number }; // trying to return an object

 This code would be invalid because JavaScript treats the curly braces as
 function body wrappers (not as code that creates a JS object).
 To "tell" JavaScript that an object should be created (and returned) instead,
 the code would need to be adjusted like this:

   number => ({ age: number }); // wrapping the object in extra parentheses 

 By wrapping the object and its curly braces with an extra pair of parentheses,
 JavaScript understands that the curly braces are not there to define a function body 
 but instead to create an object. Hence that object then gets returned.
 
 */


 /* functions exercise from course:
 <script>
      const quizData = {"title":"Exercise: Working with Functions","hasInstructions":false,"hasTests":true,"hasSolutions":true,"instructions":"<p>Your task is to write a new function that should be named <code>combine</code> and have the following characteristics:</p><ul><li><p>Accept <strong>three input values</strong></p></li><li><p><strong>Calculate</strong> <strong>a</strong> <strong>new value</strong> based on the three input values:&nbsp;<code>a *&nbsp;b / c</code> (if a, b &amp;&nbsp;c are the input values)</p></li><li><p><strong>Return</strong> the calculated result</p></li></ul>","tests":[{"file_name":"evaluate.js","content":"describe('combine() function', function() {\n    it('be callable', function() {\n        expect(() => combine()).not.toThrow()\n    });\n    it('return the correct result', function() {\n        const result = combine(2, 10, 2);\n        expect(result).toBe(10);\n    });\n});\n"}],"solutions":[{"file_name":"index.js","content":"function combine(a, b, c) {\n    return a * b / c;\n}\n"}]};

      function renderCodeList(rootElement, codeList, className, titlePrefix) {
        for (var i = 0; i < codeList.length; i++) {
          var elem = codeList[i];
          var jsElem = document.createElement('div');
          jsElem.className = className;
          var jsElemTitle = document.createElement('h3');
          jsElemTitle.innerHTML = titlePrefix + ' ' + (i + 1);
          var jsElemBody = document.createElement('code');
          jsElemBody.className = 'code-block black-block';
          jsElemBody.innerHTML = '<pre>' + elem.content + '</pre>';
          jsElem.appendChild(jsElemTitle);
          jsElem.appendChild(jsElemBody);
          rootElement.appendChild(jsElem);
        }
      }

      function main() {
        // display the assignment
        var codingTitle = document.getElementById('coding-title');
        codingTitle.innerHTML = quizData.title;

        var codingInstructions = document.getElementById('coding-instructions');
        if (quizData.hasInstructions) {
          codingInstructions.innerHTML = quizData.instructions;
        } else {
          codingInstructions.innerHTML = '<span class="italic-text">' + quizData.instructions + '</span>';
        }

        // display the test(s)
        var codingTests = document.getElementById('coding-tests');
        if (!quizData.hasTests) {
          codingTests.innerHTML = '<span class="italic-text">' + quizData.tests + '</span>';
        } else {
          renderCodeList(codingTests, quizData.tests, 'coding-test', 'Test');
        }

        // display the solution(s)
        var codingSolutions = document.getElementById('coding-solutions');
        if (!quizData.hasSolutions) {
          codingSolutions.innerHTML = '<span class="italic-text">' + quizData.solutions + '</span>';
        } else {
          renderCodeList(codingSolutions, quizData.solutions, 'coding-solution', 'Solution');
        }
      }
    </script>
 */