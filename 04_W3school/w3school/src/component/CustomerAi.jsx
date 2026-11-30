import { useParams } from "react-router-dom"
/*
useParams() is a React Router hook
that returns an object containing the
URL parameters for the current matched route. 
For example, if the URL is:
http://localhost:5173/customer/Tobias

The hook returns an object equivalent to:
```
{
  name: 'Tobias'
}
```
We use JavaScript destructuring to extract the name property.
 */

function CustomerAi() {
   const { name } = useParams(); 

   return (
      <div>
         <h1>Hello {name}</h1>
         <p>Welcome to the customer page.</p>
      </div>
   );
}

export default CustomerAi