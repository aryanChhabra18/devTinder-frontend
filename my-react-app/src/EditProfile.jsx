// import { useState } from "react";
// import axios from "axios";
// import { useSelector, useDispatch } from "react-redux";
// import { base_url } from "./utils/constants";
// import { addUser } from "./utils/userSlice";
// import UserCard from "./UserCard";

// const EditProfile = () => {
//   const user = useSelector((store) => store.user);
//   const dispatch = useDispatch();

//   // local state for form
//   const [formData, setFormData] = useState({
//     firstName: user?.firstName || "",
//     lastName: user?.lastName || "",
//     age: user?.age || "",
//     gender: user?.gender || "",
//     about: user?.about || "",
//   });

//   // handle input changes
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // save to backend
//   const handleSave = async () => {
//     try {
//       const res = await axios.patch(base_url + "/profile/edit", formData, {
//         withCredentials: true,
//       });
//       dispatch(addUser(res.data)); // update redux store
//       alert("Profile updated!");
//     } catch (err) {
//       console.error(err.message);
//     }
//   };

//   return (
//     <div className="flex gap-8">
//       {/* Edit Form */}
//       <div className="card bg-base-100 w-96 shadow-sm p-6">
//         <h2 className="text-xl font-bold mb-4">Edit Profile</h2>

//         <input
//           type="text"
//           name="firstName"
//           placeholder="First Name"
//           value={formData.firstName}
//           onChange={handleChange}
//           className="input input-bordered w-full mb-2"
//         />

//         <input
//           type="text"
//           name="lastName"
//           placeholder="Last Name"
//           value={formData.lastName}
//           onChange={handleChange}
//           className="input input-bordered w-full mb-2"
//         />

//         <input
//           type="number"
//           name="age"
//           placeholder="Age"
//           value={formData.age}
//           onChange={handleChange}
//           className="input input-bordered w-full mb-2"
//         />

//         <input
//           type="text"
//           name="gender"
//           placeholder="Gender"
//           value={formData.gender}
//           onChange={handleChange}
//           className="input input-bordered w-full mb-2"
//         />

//         <textarea
//           name="about"
//           placeholder="About"
//           value={formData.about}
//           onChange={handleChange}
//           className="textarea textarea-bordered w-full mb-2"
//         />

//         <button className="btn btn-primary w-full" onClick={handleSave}>
//           Save
//         </button>
//       </div>

//       {/* Live UserCard Preview */}
//       <div>
//         <h2 className="text-xl font-bold mb-4">Live Preview</h2>
//         <UserCard user={{ ...formData, _id: "preview" }} />

//       </div>
//     </div>
//   );
// };

// export default EditProfile;
import { useState } from "react";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import { base_url } from "./utils/constants";
import { addUser } from "./utils/userSlice";
import UserCard from "./UserCard";

const EditProfile = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();

  // local state for form
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    age: user?.age || "",
    gender: user?.gender || "",
    about: user?.about || "",
  });

  const [isLoading, setIsLoading] = useState(false);

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };


  const handleSave = async () => {
    setIsLoading(true);
    try {
      const res = await axios.patch(base_url + "/profile/edit", formData, {
        withCredentials: true,
      });
      dispatch(addUser(res.data)); // update redux store
      // Show success toast
      const toast = document.createElement('div');
      toast.className = 'toast toast-top toast-center';
      toast.innerHTML = `
        <div class="alert alert-success">
          <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Profile updated successfully!</span>
        </div>
      `;
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 3000);
    } catch (err) {
      console.error(err.message);
      alert("Failed to update profile. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
            Edit Your Profile
          </h1>
          <p className="text-base-content/70 text-lg">
            Make your developer profile stand out
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Edit Form */}
          <div className="card bg-base-100/70 backdrop-blur-md shadow-2xl border border-base-300">
            <div className="card-body p-8">
              <h2 className="card-title text-2xl mb-6 flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </div>
                Personal Information
              </h2>

              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">First Name</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      placeholder="Enter your first name"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="input input-bordered focus:input-primary transition-colors duration-200"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">Last Name</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      placeholder="Enter your last name"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="input input-bordered focus:input-primary transition-colors duration-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">Age</span>
                    </label>
                    <input
                      type="number"
                      name="age"
                      placeholder="Enter your age"
                      value={formData.age}
                      onChange={handleChange}
                      className="input input-bordered focus:input-primary transition-colors duration-200"
                      min="18"
                      max="100"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">Gender</span>
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="select select-bordered focus:select-primary transition-colors duration-200"
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      
                     
                    </select>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-medium">About You</span>
                    <span className="label-text-alt text-base-content/60">
                      {formData.about.length}/500
                    </span>
                  </label>
                  <textarea
                    name="about"
                    placeholder="Tell other developers about yourself, your interests, skills, and what you're looking for..."
                    value={formData.about}
                    onChange={handleChange}
                    className="textarea textarea-bordered h-32 focus:textarea-primary transition-colors duration-200 resize-none"
                    maxLength="500"
                  />
                  <label className="label">
                    <span className="label-text-alt text-base-content/60">
                      Share your coding interests, tech stack, projects, or what kind of connections you're seeking
                    </span>
                  </label>
                </div>
              </div>

              <div className="card-actions mt-8">
                <button 
                  className={`btn btn-primary btn-lg w-full bg-gradient-to-r from-primary to-secondary border-none hover:scale-105 transition-transform duration-200 shadow-lg ${isLoading ? 'loading' : ''}`}
                  onClick={handleSave}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <span className="loading loading-spinner"></span>
                      Updating...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Live Preview */}
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-base-content mb-2 flex items-center justify-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                Live Preview
              </h2>
              <p className="text-base-content/70">
                See how your profile will appear to other developers
              </p>
            </div>

            <div className="flex justify-center">
              <UserCard user={{ ...formData, _id: "preview" }} />
            </div>

            <div className="card bg-base-200/50 backdrop-blur-sm">
              <div className="card-body p-6">
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Profile Tips
                </h3>
                <ul className="space-y-2 text-sm text-base-content/70">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Use a clear, professional profile picture</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Mention your tech stack and interests</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Be authentic about what you're looking for</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">•</span>
                    <span>Keep your bio concise but informative</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;