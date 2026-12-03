import { useEffect, useState } from "react";

function UseStateExample() {
   // Declare a state variable
   const [count, setCount] = useState(0);

   // useEffect:
   // Synchronize the browser tab title with count
   useEffect(() => {
      document.title = `Count: ${count}`

      console.log('useEffect executed!');
   } , [count]);


   // Function to increase the count
   function increaseCount() {
      setCount(count + 1);
   }

   // Function to decrease the count
   function decreaseCount() {
      setCount(count - 1);
   }

   return (
      <div>
         <h2>useState Example</h2>

         <h3>Count: {count}</h3>

         <button onClick={increaseCount}
         >Increase</button>

         <button onClick={decreaseCount}
         >Decrease</button>

         <button onClick={() => setCount(0)}
         >Reset</button>
      </div>
   )

}

export default UseStateExample