import { useRef, useState } from "react";

function UseRefExample() {
   // Create a reference
   const inputRef = useRef(null);
   const [seconds, setSeconds] = useState(0);


   //Focus the input element
   function focusInput() {
      inputRef.current.focus()
   }

   // store the interval ID
   const timerRef = useRef(null);

   function startTimer() {
      // prevent multiple intervals
      if(timerRef.current !== null) return

      timerRef.current = setInterval(() => {
         setSeconds(previous => previous + 1)
      }, 1000)
   }

   function stopTimer() {
      clearInterval(timerRef.current)
      timerRef.current = null;
   }

   function resetTimer() {
      stopTimer()
      setSeconds(0)
   }

   return (
      <div>
         <h2>useRef Example</h2>

         <input 
            ref={inputRef}
            type="text"
            placeholder="Enter your username"
         />

         <button onClick={focusInput}
         >Focus input</button>

         <hr></hr>
         <h2>Stopwatch</h2>

         <h1>{seconds} seconds</h1>

         <button onClick={startTimer}>Start</button>
         <button onClick={stopTimer}>Stop</button>
         <button onClick={resetTimer}>Reset</button>
      </div>
   )
}

export default UseRefExample