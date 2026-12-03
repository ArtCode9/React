import UseStateExample from "./UseStateExample";
import UseContextExample from "./UseContextExample";
import UseRefExample from "./UseRefExample";

function HooksPlayground() {


   return (
      <div style={{
         margin: "22px",
         padding: "22px",
         backgroundColor: "lightgreen",
         borderRadius: "22px",
         }}>
         <h2>React Hooks Playground</h2>

         <UseStateExample />
         <UseContextExample />
         <UseRefExample />
      </div>
   );
}


export default HooksPlayground

/* 
check this files :
UseStateExample.jsx
UserContext.jsx
UserInfo.jsx
UserProfile.jsx
UseContextExample.jsx
UseRefExample.jsx
*/