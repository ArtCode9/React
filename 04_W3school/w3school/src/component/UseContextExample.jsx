import { useState } from "react";

import UserContext from "./UserContext";
import UserProfile

from "./UserProfile";

function UseContextExample() {
  const [user, setUser] = useState({
    username: 'Art',
    email: 'art@example.com'
  })

  function changeUsername() {
    setUser(previousUser => ({
      ...previousUser,
      username: 'Developer'
    }))
  }

  return (
    <UserContext.Provider value={user}>
      <div>
         <hr></hr>
        <h1>useContext Example</h1>

        <UserProfile />

        <button onClick={changeUsername}>
          Change Username
        </button>
        <hr></hr>
      </div>
    </UserContext.Provider>
  )
}

export default UseContextExample