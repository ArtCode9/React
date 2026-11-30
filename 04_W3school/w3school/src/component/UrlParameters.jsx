/* 
URL Parameters:
URL parameters are variables that you can add to your route paths.
They are often used to pass data between components.

In the path http://localhost:5173/customer/Tobias, the URL parameter is Tobias.
URL parameters let you create dynamic routes where part
of the URL can change. Think of them as variables in your URL.

React Router provides the useParams hook
to access these parameters in your components.

Here's a simple example with a greeting page
that can say hello to different customers:
*/

/* 
import { BrowserRouter, Routes, Route, Link, useParams } from 'react-router-dom';

function Info() {
  const { firstname } = useParams();
  return <h1>Hello, {firstname}!</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/customer/Emil">Emil</Link> | 
        <Link to="/customer/Tobias">Tobias</Link> |
        <Link to="/customer/Linus">Linus</Link>
      </nav>

      <Routes>
        <Route path="/customer/:firstname" element={<Info />} />
      </Routes>
    </BrowserRouter>
  );
}
*/

/* 
In this example:

:firstname in the route path is the URL parameter
If you visit /customer/Emil, you'll see "Hello, Emil"
If you visit /customer/Tobias, you'll see "Hello, Tobias"
If you visit /customer/Linus, you'll see "Hello, Linus"
You can use any name in the URL, and the greeting will work!, try this http://localhost:5173/customer/John
*/


/* 
Check File:

CustomerAi.jsx -- App.jsx
*/