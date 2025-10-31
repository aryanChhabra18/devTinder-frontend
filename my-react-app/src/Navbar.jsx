// import { useDispatch, useSelector } from "react-redux"
// import { Link, useNavigate } from "react-router-dom"
// import { base_url } from "./utils/constants"
// import axios from "axios"
// import { removeUser } from "./utils/userSlice"


// const Navbar = () => {

//   const dispatch = useDispatch()
//   const navigate = useNavigate()
//   const handleLogout = async () => {
//     await axios.post(base_url + "/auth/logout", {}, {
//       withCredentials: true
//     })
//     dispatch(removeUser())
//     return navigate("/login")

//   }

//   const user = useSelector((store) => store.user)
//   return (
//     <>
//       <div className="navbar bg-base-200 shadow-sm">
//         <div className="flex-1">
//           <Link to="/" className="btn btn-ghost text-xl">DevTinder</Link>
//         </div>
//         <div className="flex gap-2">
//           <input type="text" placeholder="Search" className="input input-bordered w-24 md:w-auto" />
//           <div className="dropdown dropdown-end mx-5 flex">

//             <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
//               {user && (<div className="w-10 rounded-full">
//                 <img
//                   alt="Avatar"
//                   src={user?.profilePic || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}
//                 />

//               </div>)}
//             </div>
//             <ul
//               tabIndex={0}
//               className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
//               <li>
//                 <Link to="/profile" className="justify-between">
//                   Profile
//                   <span className="badge">New</span>
//                 </Link>
//               </li>
//               <li><Link to="/connections" >Connections</Link></li>
//               <li><Link to="/pending-requests" >Pending Requests</Link></li>
//               <li><a onClick={handleLogout}>Logout</a></li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </>
//   )
// }

// export default Navbar

import { useDispatch, useSelector } from "react-redux"
import { Link, useNavigate } from "react-router-dom"
import { base_url } from "./utils/constants"
import axios from "axios"
import { removeUser } from "./utils/userSlice"

const Navbar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const handleLogout = async () => {
    await axios.post(base_url + "/auth/logout", {}, {
      withCredentials: true
    })
    dispatch(removeUser())
    return navigate("/login")
  }

  const user = useSelector((store) => store.user)
  
  return (
    <>
      <div className="navbar bg-gradient-to-r from-primary/10 via-base-100 to-secondary/10 backdrop-blur-md shadow-lg border-b border-base-300">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost text-2xl font-bold hover:scale-105 transition-transform duration-200">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">💻</span>
              </div>
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                DevTinder
              </span>
            </div>
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="form-control">
            <div className="input-group">
              <input 
                type="text" 
                placeholder="Search developers..." 
                className="input input-bordered input-md w-full max-w-xs bg-base-200/50 focus:bg-base-100 transition-colors duration-200" 
              />
              <button className="btn btn-square btn-md bg-gradient-to-r from-primary to-secondary border-none text-white hover:scale-105 transition-transform duration-200">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m21 21-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>
          
          {user && (
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar hover:scale-110 transition-transform duration-200 ring-2 ring-primary/20 hover:ring-primary/40">
                <div className="w-10 rounded-full overflow-hidden">
                  <img
                    alt="Avatar"
                    src={user?.profilePic || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100/95 backdrop-blur-md rounded-box z-[1] mt-3 w-60 p-3 shadow-2xl border border-base-300">
                <li className="menu-title text-base-content/70 mb-2">
                  <span>Welcome, {user?.firstName}!</span>
                </li>
                <li>
                  <Link to="/profile" className="flex items-center gap-3 hover:bg-primary/10 rounded-lg transition-colors duration-200">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Profile
                    <span className="badge badge-primary badge-sm ml-auto">New</span>
                  </Link>
                </li>
                <li>
                  <Link to="/connections" className="flex items-center gap-3 hover:bg-primary/10 rounded-lg transition-colors duration-200">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                    Connections
                  </Link>
                </li>
                <li>
                  <Link to="/pending-requests" className="flex items-center gap-3 hover:bg-primary/10 rounded-lg transition-colors duration-200">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Pending Requests
                  </Link>
                </li>
                <div className="divider my-2"></div>
                <li>
                  <a onClick={handleLogout} className="flex items-center gap-3 text-error hover:bg-error/10 rounded-lg transition-colors duration-200">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Logout
                  </a>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default Navbar