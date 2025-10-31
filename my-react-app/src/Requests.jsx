// import axios from "axios"
// import { base_url } from "./utils/constants"
// import { useDispatch, useSelector } from "react-redux"
// import { useEffect, useState } from "react"
// import { removeRequest, addRequests } from "./utils/requestSlice"

// const Requests = () => {
//   const dispatch = useDispatch()
//   const requests = useSelector((store) => store.requests)
//   // const [showbtn , setShowBtn] = useState(true)

//   const reviewRequest = async (status, _id) => {
//     try {
//       const res = await axios.post(base_url + "/request/review/" + status + "/" + _id, {}, {
//         withCredentials: true
//       })
//       // setShowBtn(!showbtn)
//       dispatch(removeRequest(_id))
//     }
//     catch (err) {
//       console.error(err.message)
//     }
//   }

//   const fetchRequests = async () => {
//     try {
//       const res = await axios.get(base_url + "/user/requests/pending", {
//         withCredentials: true
//       })

//       dispatch(addRequests(res.data.data))

//     }
//     catch (err) {
//       console.error(err.message)
//     }

//   }

//   useEffect(() => {
//     fetchRequests();
//   }, [])
//   if (!requests) return <h1>Loading...</h1>;

//   if (requests.length === 0) return <h1>no requests found</h1>
//   return (
//     <div>
//       {requests.map((req) => {
//         // incoming pending request document shape assumed:
//         // { _id: <requestId>, fromUserId: { _id, firstName, lastName, age, gender, about } }
//         const sender = req?.fromUserId ?? {};
//         const {
//           _id: senderId,
//           firstName = "",
//           lastName = "",
//           age,
//           gender,
//           about = "",
//         } = sender;

//         return (
//           <div key={req._id}>
//             <div>
//               <h2>{`${firstName} ${lastName}`}</h2>
//               {age && gender ? <p>{`${age}, ${gender}`}</p> : null}
//               <p>{about}</p>
//             </div>
//             <div>
//               <button onClick={() => reviewRequest("accepted", req._id)}>Accept</button>
//               <button onClick={() => reviewRequest("rejected", req._id)}>Reject</button>
//             </div>
//           </div>
//         );
//       })}
//     </div>
//   );

// }

// export default Requests

import axios from "axios"
import { base_url } from "./utils/constants"
import { useDispatch, useSelector } from "react-redux"
import { useEffect, useState } from "react"
import { removeRequest, addRequests } from "./utils/requestSlice"

const Requests = () => {
  const dispatch = useDispatch()
  const requests = useSelector((store) => store.requests)
  const [processingRequests, setProcessingRequests] = useState(new Set())

  const reviewRequest = async (status, _id) => {
    setProcessingRequests(prev => new Set([...prev, _id]))
    try {
      const res = await axios.post(base_url + "/request/review/" + status + "/" + _id, {}, {
        withCredentials: true
      })
      dispatch(removeRequest(_id))

      // Show success message
      const toast = document.createElement('div');
      toast.className = 'toast toast-top toast-center';
      toast.innerHTML = `
        <div class="alert alert-success">
          <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Request ${status} successfully!</span>
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    }
    catch (err) {
      console.error(err.message)
    } finally {
      setProcessingRequests(prev => {
        const newSet = new Set(prev)
        newSet.delete(_id)
        return newSet
      })
    }
  }

  const fetchRequests = async () => {
    try {
      const res = await axios.get(base_url + "/user/requests/pending", {
        withCredentials: true
      })
      dispatch(addRequests(res.data.data))
    }
    catch (err) {
      console.error(err.message)
    }
  }

  useEffect(() => {
    fetchRequests();
  }, [])

  if (!requests) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5 flex items-center justify-center">
        <div className="text-center">
          <div className="loading loading-spinner loading-lg text-primary mb-4"></div>
          <h2 className="text-2xl font-bold text-base-content mb-2">Loading Requests</h2>
          <p className="text-base-content/70">Checking your pending requests...</p>
        </div>
      </div>
    );
  }

  if (requests.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
            <svg className="w-16 h-16 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
            No Pending Requests
          </h2>
          <p className="text-base-content/70 text-lg mb-6">
            You're all caught up! New connection requests will appear here.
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
          Connection Requests
        </h1>
        <p className="text-base-content/70 text-lg">
          {requests.length} developer{requests.length !== 1 ? 's' : ''} want{requests.length === 1 ? 's' : ''} to connect with you
        </p>
        <div className="mt-4 flex justify-center">
          <div className="stats shadow-lg bg-base-100/70 backdrop-blur-md border border-base-300">
            <div className="stat place-items-center">
              <div className="stat-title">Pending Requests</div>
              <div className="stat-value text-primary">{requests.length}</div>
              <div className="stat-desc">Waiting for your decision</div>
            </div>
          </div>
        </div>
      </div>

      {/* Requests Grid */}
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {requests.map((req, index) => {
            const sender = req?.fromUserId ?? {};
            const {
              _id: senderId,
              firstName = "",
              lastName = "",
              age,
              gender,
              about = "",
              profilePic
            } = sender;

            const isProcessing = processingRequests.has(req._id);

            return (
              <div
                key={req._id}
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
                    <div className="badge badge-warning badge-lg animate-pulse">
                      Pending
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </figure>

                <div className="card-body p-6">
                  <div className="flex items-start justify-between mb-3">
                    <h2 className="card-title text-xl font-bold text-base-content">
                      {`${firstName} ${lastName}`}
                    </h2>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-warning rounded-full animate-pulse"></div>
                      <span className="text-xs text-base-content/60">New Request</span>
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

                  <div className="card-actions justify-center gap-3 mt-auto">
                    <button
                      className={`btn btn-error btn-sm flex-1 hover:scale-105 transition-all duration-200 ${isProcessing ? 'loading' : ''}`}
                      onClick={() => reviewRequest("rejected", req._id)}
                      disabled={isProcessing}
                    >
                      {!isProcessing && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                      {isProcessing ? "Processing..." : "Decline"}
                    </button>

                    <button
                      className={`btn btn-success btn-sm flex-1 hover:scale-105 transition-all duration-200 shadow-lg ${isProcessing ? 'loading' : ''}`}
                      onClick={() => reviewRequest("accepted", req._id)}
                      disabled={isProcessing}
                    >
                      {!isProcessing && (
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                      {isProcessing ? "Processing..." : "Accept"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tips Card */}
        <div className="mt-12 flex justify-center">
          <div className="card bg-gradient-to-r from-primary/10 to-secondary/10 backdrop-blur-md border border-base-300 max-w-lg">
            <div className="card-body text-center p-8">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">Review Carefully</h3>
              <p className="text-base-content/70 mb-4 text-sm leading-relaxed">
                Take your time to review each profile. Accepted connections will be able to message you and view your extended profile information.
              </p>
              <div className="flex justify-center gap-4 text-xs text-base-content/60">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span>Accept to connect</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-error rounded-full"></div>
                  <span>Decline politely</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Requests