import { useContext } from 'react'
import UserContext from './UserContext'

function UserInfo() {
  // Read the value from the nearest UserContext Provider
  const user = useContext(UserContext)

  return (
    <div>
      <h3>User Information</h3>

      <p>Username: {user.username}</p>
      <p>Email: {user.email}</p>
    </div>
  )
}

export default UserInfo