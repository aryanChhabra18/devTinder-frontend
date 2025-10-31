// import axios from "axios"
// import { base_url } from "./utils/constants"
// import { useDispatch, useSelector } from "react-redux"
// import { addFeed } from "./utils/feedSlice";
// import { useEffect } from "react";
// import UserCard from "./UserCard";

// const Feed = () => {
//   const feed = useSelector((store) => store.feed)
//   const dispatch = useDispatch();

//   const getFeed = async () => {
//     if (feed.length > 0) return
//     try {
//       const res = await axios.get(base_url + "/user/feed", {
//         withCredentials: true
//       })
//       console.log("Feed API Response:", res.data)
//       dispatch(addFeed(res.data))
//     }
//     catch (e) {
//       console.error(e.message)
//     }
//   }


//   useEffect(() => {
//     getFeed()
//   }, [])

//   if (!feed) return <h1>Loading...</h1>;
//   if (feed.length <= 0) return <h1>No new users found</h1>;

//   return (
//     <div>
//       {feed.map((user) => (
//         <UserCard key={user._id} user={user} />
//       ))}
//     </div>
//   );


// }

// export default Feed

import axios from "axios"
import { base_url } from "./utils/constants"
import { useDispatch, useSelector } from "react-redux"
import { addFeed } from "./utils/feedSlice";
import { useEffect } from "react";
import UserCard from "./UserCard";

const Feed = () => {
  const feed = useSelector((store) => store.feed)
  const dispatch = useDispatch();
  console.log("feed rendered")
  const getFeed = async () => {
    if (feed.length > 0) return
    try {
      const res = await axios.get(base_url + "/user/feed", {
        withCredentials: true
      })
      console.log("Feed API Response:", res.data)
      dispatch(addFeed(res.data))
    }
    catch (e) {
      console.error(e.message)
    }
  }

  useEffect(() => {
    console.log("feed mounted")
    getFeed()
  }, [])

  if (!feed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5 flex items-center justify-center">
        <div className="text-center">
          <div className="loading loading-spinner loading-lg text-primary mb-4"></div>
          <h2 className="text-2xl font-bold text-base-content mb-2">Loading Developers</h2>
          <p className="text-base-content/70">Finding amazing developers for you...</p>
        </div>
      </div>
    );
  }

  if (feed.length <= 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center">
            <svg className="w-16 h-16 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-4">
            No New Developers
          </h2>
          <p className="text-base-content/70 text-lg mb-6">
            You've seen all available developers! Check back later for new connections, or update your preferences.
          </p>
          <div className="space-y-3">
            <button 
              onClick={() => window.location.reload()} 
              className="btn btn-primary btn-wide bg-gradient-to-r from-primary to-secondary border-none hover:scale-105 transition-transform duration-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh Feed
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
          Discover Developers
        </h1>
        <p className="text-base-content/70 text-lg">
          Swipe through amazing developers and make connections
        </p>
        <div className="mt-4 flex justify-center">
          <div className="stats shadow-lg bg-base-100/70 backdrop-blur-md border border-base-300">
            <div className="stat place-items-center">
              <div className="stat-title">Developers Found</div>
              <div className="stat-value text-primary">{feed.length}</div>
              <div className="stat-desc">Ready to connect</div>
            </div>
          </div>
        </div>
      </div>

      {/* Feed Grid */}
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center space-y-6">
          {feed.map((user, index) => (
            <div 
              key={user._id} 
              className="animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <UserCard user={user} />
            </div>
          ))}
        </div>

        {/* Action Hints */}
        <div className="text-center mt-12 mb-8">
          <div className="card bg-base-100/70 backdrop-blur-md shadow-lg border border-base-300 max-w-md mx-auto">
            <div className="card-body p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center justify-center gap-2">
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                How It Works
              </h3>
              <div className="space-y-3 text-sm text-base-content/70">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-error/20 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </div>
                  <span><strong>Pass:</strong> Skip to the next developer</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                    </svg>
                  </div>
                  <span><strong>Connect:</strong> Send a connection request</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Feed