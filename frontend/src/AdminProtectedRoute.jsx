import { Navigate }
  from 'react-router-dom'

function AdminProtectedRoute({
  children
}) {

  const user =
    JSON.parse(
      localStorage.getItem('user')
    )

  console.log(user)

  if (
    user?.systemRole !== 'admin'
  ) {


    return <Navigate to="/" />


  }

  return children

}

export default AdminProtectedRoute
