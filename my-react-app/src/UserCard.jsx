// import axios from "axios";
// import { base_url } from "./utils/constants";
// import { useDispatch } from "react-redux";
// import { removeUserFromFeed } from "./utils/feedSlice";

// const UserCard = ({ user }) => {
//   const dispatch = useDispatch();

//   if (!user || !user._id) return null; // safety check

//   const handleClick = async (status, userId) => {
//     try {
//       await axios.post(
//         `${base_url}/request/send/${status}/${userId}`,
//         {},
//         { withCredentials: true }
//       );
//       dispatch(removeUserFromFeed(userId));
//     } catch (err) {
//       console.error(err.message);
//     }
//   };

//   // Ensure a valid image URL or fallback to placeholder
//   const profilePic =
//     user.profilePic && user.profilePic.trim() !== ""
//       ? user.profilePic
//       : "https://via.placeholder.com/300";

//   return (
//     <div className="card bg-base-100 w-96 shadow-sm my-4">
//       <figure>
//         <img
//           src={profilePic}
//           alt={user.firstName || "User"}
//           className="w-full h-60 object-cover"
//         />
//       </figure>
//       <div className="card-body">
//         <h2 className="card-title">
//           {user.firstName || ""} {user.lastName || ""}
//         </h2>
//         {user.age && user.gender && <p>{user.age}, {user.gender}</p>}
//         {user.about && <p>{user.about}</p>}
//         <div className="card-actions justify-end">
//           <button
//             className="btn btn-secondary"
//             onClick={() => handleClick("ignore", user._id)}
//           >
//             Ignore
//           </button>
//           <button
//             className="btn btn-primary"
//             onClick={() => handleClick("interested", user._id)}
//           >
//             Interested
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserCard;

import axios from "axios";
import { base_url } from "./utils/constants";
import { useDispatch } from "react-redux";
import { removeUserFromFeed } from "./utils/feedSlice";

const UserCard = ({ user }) => {
  const dispatch = useDispatch();

  if (!user || !user._id) return null;

  const handleClick = async (status, userId) => {
    try {
      await axios.post(
        `${base_url}/request/send/${status}/${userId}`,
        {},
        { withCredentials: true }
      );
      dispatch(removeUserFromFeed(userId));
    } catch (err) {
      console.error(err.message);
    }
  };

 
  const profilePic =
    user.profilePic && user.profilePic.trim() !== ""
      ? user.profilePic
      : "https://via.placeholder.com/300";

  return (
    <div className="card bg-gradient-to-br from-base-100 to-base-200 w-96 shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:-translate-y-2 my-6 mx-auto border border-base-300 overflow-hidden">
      <figure className="relative overflow-hidden">
        <img
          src={profilePic}
          alt={user.firstName || "User"}
          className="w-full h-80 object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
      </figure>
      
      <div className="card-body p-6 bg-base-100">
        <div className="flex items-center justify-between mb-3">
          <h2 className="card-title text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            {user.firstName || ""} {user.lastName || ""}
          </h2>
          <div className="badge badge-primary badge-outline">
            Developer
          </div>
        </div>
        
        {user.age && user.gender && (
          <div className="flex items-center gap-2 mb-2">
            <div className="badge badge-ghost">
              🎂 {user.age}
            </div>
            <div className="badge badge-ghost">
              👤 {user.gender}
            </div>
          </div>
        )}
        
        {user.about && (
          <div className="bg-base-200 rounded-xl p-4 mb-4">
            <p className="text-base-content/80 leading-relaxed">
              {user.about}
            </p>
          </div>
        )}
        
        <div className="card-actions justify-center gap-4 mt-4">
          <button
            className="btn btn-outline btn-error flex-1 group hover:scale-105 transition-all duration-200"
            onClick={() => handleClick("ignore", user._id)}
          >
            <svg className="w-5 h-5 group-hover:rotate-12 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Pass
          </button>
          <button
            className="btn btn-primary flex-1 group hover:scale-105 transition-all duration-200 shadow-lg"
            onClick={() => handleClick("interested", user._id)}
          >
            <svg className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            Connect
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;