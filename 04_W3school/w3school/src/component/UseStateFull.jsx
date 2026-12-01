/* 
The React useState Hook allows us to track state in a function component.
State generally refers to data or properties that need to be tracking in an application.

To use the useState Hook, we first need to import it into our component.

Initialize useState:
We initialize our state by calling useState in our function component.
useState accepts an initial state and returns two values:
   - The current state
   - A function that updates the state


Notice that again, we are destructuring the returned values from useState.
The first value, color, is our current state.
The second value, setColor, is the function that is used to update our state.
These names are variables that can be named anything you would like.
Lastly, we set the initial state to "red": useState("red")

``We should never directly update state <<<< note


The useState Hook can be used to keep track of strings,
numbers, booleans, arrays, objects, and any combination of these!

We could create multiple state Hooks to track individual values.
*/
import { useState } from "react";

function UseStateFull() {
   const [skill, setSkill] = useState("FullStack");
   const [src, setSrc] = useState("Udemy");
   const [cors, setCourse] = useState({
      folder1: "React",
      folder2: "JS",
      folder3: "sass"
   }); 

   const updateCors = () => {
      setCourse(prev => {
         return {...prev, folder3: "CSS Modules"}
      });
   };

   return (
      <div>
         <hr></hr>
         <h1>I am specialist in {skill}</h1>
         <h3>My resource for learning is {src}</h3>
         <p>This is it all folder i have {cors.folder1} , {cors.folder2} , {cors.folder3}</p>
         <button
            type="button"
            onClick={() => updateCors()}
         >
            update this 
         </button>
         <button
            type="button"
            onClick={() => setSkill("Frontend")}
         >
            update my skill
         </button>
         <button 
            type="button"
            onClick={() => setSrc("YouTube")}
         >
            update  source
         </button>
         <hr></hr>
      </div>
   );
}

export default UseStateFull

/* 
Because we need the current value of state, we pass a function into our updateCors function.
This function receives the previous value.

We then return an object, spreading the previousState and overwriting only the color.


*/