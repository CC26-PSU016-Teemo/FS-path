// import { Navigate } from "react-router-dom";

// import { useAuth }
//   from "../../context/AuthContext";

// export default function ProtectedRoute({
//   children
// }) {

//   const {
//     isLoggedIn,
//     loading,
//   } = useAuth();

//   // tunggu auth selesai
//   if (loading) {

//     return (

//       <div className="h-screen flex items-center justify-center">

//         Loading...

//       </div>

//     );

//   }

//   // belum login
//   if (!isLoggedIn) {

//     return (
//       <Navigate
//         to="/"
//         replace
//       />
//     );

//   }

//   return children;

// }