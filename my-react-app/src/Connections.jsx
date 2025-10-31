// // import axios from "axios"
// import { base_url } from "./utils/constants"
// import { useEffect } from "react"
// import { useDispatch, useSelector } from "react-redux"
// import { addConnections } from "./utils/connectionSlice"

// const Connections = () => {
//   const connections = useSelector((store) => store.connections)
//   const dispatch = useDispatch()
//   const fetchConnections = async () => {
//     try {
//       const res = await axios.get(base_url + "/user/requests/connections", {
//         withCredentials: true
//       })
//       dispatch(addConnections(res.data.data))
//     }
//     catch (err) {
//       console.error(err.message)
//     }
//   }

//   useEffect(() => {
//     fetchConnections()
//   }, [])

//   if (!connections) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5 flex items-center justify-center">
//         <div className="text-center">
//           <div className="loading loading-spinner loading-lg text-primary mb-4"></div>
//           <h2 className="text-2xl font-bold text-base-content mb-2">Loading Connections</h2>
//           <p className="text-base-content/70">Fetching your developer network...</p>
//         </div>
//       </div>
//     );
//   }

//   if (connections.length === 0) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5 flex items-center justify-center p-4">
//         <div className="text-center max-w-md">
//           <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
//             <svg className="w-16 h-16 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//             </svg>
//           </div>
//           <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
//             No Connections Yet
//           </h2>
//           <p className="text-base-content/70 text-lg mb-6">
//             Start exploring the feed to connect with amazing developers!
//           </p>
//           <a href="/" className="btn btn-primary btn-wide bg-gradient-to-r from-primary to-secondary border-none hover:scale-105 transition-transform duration-200">
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//             </svg>
//             Discover Developers
//           </a>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5 py-8">
//       {/* Header */}
//       <div className="text-center mb-8">
//         <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
//           Your Connections
//         </h1>
//         <p className="text-base-content/70 text-lg">
//           Your developer network of {connections.length} connection{connections.length !== 1 ? 's' : ''}
//         </p>
//         <div className="mt-4 flex justify-center">
//           <div className="stats shadow-lg bg-base-100/70 backdrop-blur-md border border-base-300">
//             <div className="stat place-items-center">
//               <div className="stat-title">Total Connections</div>
//               <div className="stat-value text-primary">{connections.length}</div>
//               <div className="stat-desc">Active developers</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Connections Grid */}
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
//           {connections.map(({ _id, firstName, lastName, age, gender, about, profilePic }, index) => (
//             <div 
//               key={_id} 
//               className="card bg-base-100/70 backdrop-blur-md shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-base-300 animate-fade-in"
//               style={{ animationDelay: `${index * 100}ms` }}
//             >
//               <figure className="relative overflow-hidden h-48">
//                 <img
//                   src={profilePic || "https://via.placeholder.com/300"}
//                   alt={`${firstName} ${lastName}`}
//                   className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
//                 />
//                 <div className="absolute top-4 right-4">
//                   <div className="badge badge-primary badge-lg">
//                     Connected
//                   </div>
//                 </div>
//               </figure>
              
//               <div className="card-body p-6">
//                 <div className="flex items-start justify-between mb-3">
//                   <h2 className="card-title text-xl font-bold text-base-content">
//                     {firstName + " " + lastName}
//                   </h2>
//                   <div className="avatar placeholder">
//                     <div className="bg-primary text-primary-content rounded-full w-8 h-8">
//                       <span className="text-xs">
//                         {firstName?.charAt(0)}{lastName?.charAt(0)}
//                       </span>
//                     </div>
//                   </div>
//                 </div>
                
//                 {age && gender && (
//                   <div className="flex gap-2 mb-3">
//                     <div className="badge badge-ghost">
//                       🎂 {age}
//                     </div>
//                     <div className="badge badge-ghost">
//                       👤 {gender}
//                     </div>
//                   </div>
//                 )}
                
//                 {about && (
//                   <div className="bg-base-200 rounded-lg p-3 mb-4">
//                     <p className="text-base-content/80 text-sm leading-relaxed line-clamp-3">
//                       {about}
//                     </p>
//                   </div>
//                 )}
                
//                 <div className="card-actions justify-end mt-auto">
//                   <button className="btn btn-sm btn-primary btn-outline hover:scale-105 transition-transform duration-200">
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
//                     </svg>
//                     Message
//                   </button>
//                   <button className="btn btn-sm btn-ghost hover:scale-105 transition-transform duration-200">
//                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//                     </svg>
//                     View Profile
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Action Card */}
//         <div className="mt-12 flex justify-center">
//           <div className="card bg-gradient-to-r from-primary/10 to-secondary/10 backdrop-blur-md border border-base-300 max-w-md">
//             <div className="card-body text-center p-8">
//               <h3 className="text-xl font-bold mb-3">Keep Growing Your Network</h3>
//               <p className="text-base-content/70 mb-4">
//                 Connect with more amazing developers to expand your professional network
//               </p>
//               <a href="/" className="btn btn-primary bg-gradient-to-r from-primary to-secondary border-none">
//                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//                 </svg>
//                 Discover More
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Connections

import axios from "axios"
import { base_url } from "./utils/constants"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addConnections } from "./utils/connectionSlice"

const Connections = () => {
  const connections = useSelector((store) => store.connections)
  const dispatch = useDispatch()
  const fetchConnections = async () => {
    try {
      const res = await axios.get(base_url + "/user/requests/connections", {
        withCredentials: true
      })
      dispatch(addConnections(res.data.data))
    }
    catch (err) {
      console.error(err.message)
    }
  }

  useEffect(() => {
    fetchConnections()
  }, [])

  if (!connections) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5 flex items-center justify-center">
        <div className="text-center">
          <div className="loading loading-spinner loading-lg text-primary mb-4"></div>
          <h2 className="text-2xl font-bold text-base-content mb-2">Loading Connections</h2>
          <p className="text-base-content/70">Fetching your developer network...</p>
        </div>
      </div>
    );
  }

  if (connections.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
            <svg className="w-16 h-16 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
            No Connections Yet
          </h2>
          <p className="text-base-content/70 text-lg mb-6">
            Start exploring the feed to connect with amazing developers!
          </p>
          <a href="/" className="btn btn-primary btn-wide bg-gradient-to-r from-primary to-secondary border-none hover:scale-105 transition-transform duration-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Discover Developers
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
          Your Connections
        </h1>
        <p className="text-base-content/70 text-lg">
          Your developer network of {connections.length} connection{connections.length !== 1 ? 's' : ''}
        </p>
        <div className="mt-4 flex justify-center">
          <div className="stats shadow-lg bg-base-100/70 backdrop-blur-md border border-base-300">
            <div className="stat place-items-center">
              <div className="stat-title">Total Connections</div>
              <div className="stat-value text-primary">{connections.length}</div>
              <div className="stat-desc">Active developers</div>
            </div>
          </div>
        </div>
      </div>

      {/* Connections Grid */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {connections.map(({ _id, firstName, lastName, age, gender, about, profilePic }, index) => (
            <div 
              key={_id} 
              className="card bg-base-100/70 backdrop-blur-md shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-base-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <figure className="relative overflow-hidden h-48">
                <img
                  src={profilePic || "https://via.placeholder.com/300"}
                  alt={`${firstName} ${lastName}`}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <div className="badge badge-primary badge-lg">
                    Connected
                  </div>
                </div>
              </figure>
              
              <div className="card-body p-6">
                <div className="flex items-start justify-between mb-3">
                  <h2 className="card-title text-xl font-bold text-base-content">
                    {firstName + " " + lastName}
                  </h2>
                  <div className="avatar placeholder">
                    <div className="bg-primary text-primary-content rounded-full w-8 h-8">
                      <span className="text-xs">
                        {firstName?.charAt(0)}{lastName?.charAt(0)}
                      </span>
                    </div>
                  </div>
                </div>
                
                {age && gender && (
                  <div className="flex gap-2 mb-3">
                    <div className="badge badge-ghost">
                      🎂 {age}
                    </div>
                    <div className="badge badge-ghost">
                      👤 {gender}
                    </div>
                  </div>
                )}
                
                {about && (
                  <div className="bg-base-200 rounded-lg p-3 mb-4">
                    <p className="text-base-content/80 text-sm leading-relaxed line-clamp-3">
                      {about}
                    </p>
                  </div>
                )}
                
                <div className="card-actions justify-end mt-auto">
                  <button className="btn btn-sm btn-primary btn-outline hover:scale-105 transition-transform duration-200">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    Message
                  </button>
                  <button className="btn btn-sm btn-ghost hover:scale-105 transition-transform duration-200">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Card */}
        <div className="mt-12 flex justify-center">
          <div className="card bg-gradient-to-r from-primary/10 to-secondary/10 backdrop-blur-md border border-base-300 max-w-md">
            <div className="card-body text-center p-8">
              <h3 className="text-xl font-bold mb-3">Keep Growing Your Network</h3>
              <p className="text-base-content/70 mb-4">
                Connect with more amazing developers to expand your professional network
              </p>
              <a href="/" className="btn btn-primary bg-gradient-to-r from-primary to-secondary border-none">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Discover More
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


export default Connections