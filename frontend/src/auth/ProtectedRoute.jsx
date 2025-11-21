import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

function ProtectedRoute({ children }) {
  const { token } = useContext(AuthContext)

  return token ? children : <Navigate to='/' replace />
}

export default ProtectedRoute
