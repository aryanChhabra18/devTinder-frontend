// import { useState } from "react";
// import axios from "axios"
// import { useDispatch } from "react-redux";
// import { addUser } from "./utils/userSlice";
// import { useNavigate } from "react-router-dom";
// import { base_url } from "./utils/constants";

// const Login = () => {
//   const [emailId, setEmailId] = useState("")
//   const [password, setPassword] = useState("")
//   const [firstName, setFirstName] = useState("");
//   const [lastName, setLastName] = useState("");
//   const dispatch = useDispatch()
//   const navigate = useNavigate()
//   const [err, setErr] = useState("")

//   const [isLogin, setIsLogin] = useState(false);

//   const handleLogin = async () => {
//     try {
//       const res = await axios.post(base_url + "/auth/login", {
//         emailId,
//         password
//       }, { withCredentials: true })
//       dispatch(addUser(res.data))
//       return navigate("/")
//     }
//     catch (e) {
//       setErr(e.response?.data || "Something went wrong")
//       console.error(err)
//     }
//   }


//   const handleSignUp = async () => {
//     try {
//       const res = await axios.post(base_url + "/auth/signup", {
//         firstName,
//         lastName,
//         emailId,
//         password
//       }, { withCredentials: true })

//       dispatch(addUser(res.data.data))
//       return navigate("/profile")
//     }
//     catch (e) {
//       setErr(e.response?.data || "Something went wrong");
//       console.error(e);  // instead of console.error(err)
//     }
//   }


//   return (
//     <div className="flex justify-center">
//       <div className="card bg-base-300 w-96 shadow-sm">
//         <div className="card-body">
//           <h2 className="card-title justify-center">{isLogin ? "Login" : "Sign Up"}</h2>
//           <div>
//             <label className="form-control w-full max-w-xs my-2">
//               <div className="label">
//                 <span className="label-text">
//                   Email ID
//                 </span>

//               </div>
//               <input type="text" className="input input-bordered w-full max-w-xs" value={emailId}
//                 onChange={(e) => { setEmailId(e.target.value) }}
//               ></input>

//             </label>
//             {!isLogin && (<label className="form-control w-full max-w-xs my-2">
//               <div className="label">
//                 <span className="label-text">
//                   First Name
//                 </span>

//               </div>
//               <input type="text" className="input input-bordered w-full max-w-xs" value={firstName}
//                 onChange={(e) => { setFirstName(e.target.value) }}
//               ></input>

//             </label>)}
//             {!isLogin && (<label className="form-control w-full max-w-xs my-2">
//               <div className="label">
//                 <span className="label-text">
//                   Last Name
//                 </span>

//               </div>
//               <input type="text" className="input input-bordered w-full max-w-xs" value={lastName}
//                 onChange={(e) => { setLastName(e.target.value) }}
//               ></input>

//             </label>)}
//             <label className="form-control w-full max-w-xs my-2">
//               <div className="label">
//                 <span className="label-text">
//                   Password
//                 </span>

//               </div>
//               <input
//                 type="password"
//                 className="input input-bordered w-full max-w-xs"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//               />

//             </label>
//           </div>
//           {err && <p className="text-red-500">{err}</p>}
//           <div className="card-actions justify-center my-1">
//             <button className="btn btn-primary" onClick={isLogin ? handleLogin : handleSignUp}>{isLogin ? "Login" : "Sign Up"}</button>
//           </div>
//           <p
//             className="cursor-pointer"
//             onClick={() => setIsLogin((value) => !value)}
//           >
//             {!isLogin ? "new user sign up here" : "existing user login"}
//           </p>

//         </div>
//       </div>
//     </div>
//   )
// }

// export default Login
import { useState } from "react";
import axios from "axios"
import { useDispatch } from "react-redux";
import { addUser } from "./utils/userSlice";
import { useNavigate } from "react-router-dom";
import { base_url } from "./utils/constants";

const Login = () => {
  const [emailId, setEmailId] = useState("")
  const [password, setPassword] = useState("")
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [err, setErr] = useState("")

  const [isLogin, setIsLogin] = useState(false);

  const handleLogin = async () => {
    try {
      const res = await axios.post(base_url + "/auth/login", {
        emailId,
        password
      }, { withCredentials: true })
      dispatch(addUser(res.data))
      return navigate("/")
    }
    catch (e) {
      setErr(e.response?.data || "Something went wrong")
      console.error(err)
    }
  }

  const handleSignUp = async () => {
    try {
      const res = await axios.post(base_url + "/auth/signup", {
        firstName,
        lastName,
        emailId,
        password
      }, { withCredentials: true })

      dispatch(addUser(res.data.data))
      return navigate("/profile")
    }
    catch (e) {
      setErr(e.response?.data || "Something went wrong");
      console.error(e);  
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-base-100 to-secondary/5 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-2xl">
              <span className="text-white text-3xl">💻</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
            DevTinder
          </h1>
          <p className="text-base-content/70">
            Where developers connect and collaborate
          </p>
        </div>

        {/* Login/Signup Card */}
        <div className="card bg-base-100/70 backdrop-blur-md shadow-2xl border border-base-300">
          <div className="card-body p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-base-content">
                {isLogin ? "Welcome Back!" : "Join DevTinder"}
              </h2>
              <p className="text-base-content/60 mt-1">
                {isLogin ? "Sign in to continue your journey" : "Create your developer profile"}
              </p>
            </div>

            <div className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Email Address</span>
                </label>
                <div className="relative">
                  <input 
                    type="email" 
                    className="input input-bordered w-full pl-12 focus:input-primary transition-colors duration-200" 
                    placeholder="developer@example.com"
                    value={emailId}
                    onChange={(e) => { setEmailId(e.target.value) }}
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-base-content/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  </div>
                </div>
              </div>

              {!isLogin && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">First Name</span>
                    </label>
                    <input 
                      type="text" 
                      className="input input-bordered focus:input-primary transition-colors duration-200" 
                      placeholder="John"
                      value={firstName}
                      onChange={(e) => { setFirstName(e.target.value) }}
                    />
                  </div>
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text font-medium">Last Name</span>
                    </label>
                    <input 
                      type="text" 
                      className="input input-bordered focus:input-primary transition-colors duration-200" 
                      placeholder="Doe"
                      value={lastName}
                      onChange={(e) => { setLastName(e.target.value) }}
                    />
                  </div>
                </div>
              )}

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-medium">Password</span>
                </label>
                <div className="relative">
                  <input
                    type="password"
                    className="input input-bordered w-full pl-12 focus:input-primary transition-colors duration-200"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-base-content/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {err && (
              <div className="alert alert-error mt-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{err}</span>
              </div>
            )}

            <div className="form-control mt-8">
              <button 
                className="btn btn-primary btn-lg w-full bg-gradient-to-r from-primary to-secondary border-none hover:scale-105 transition-transform duration-200 shadow-lg"
                onClick={isLogin ? handleLogin : handleSignUp}
              >
                <span className="text-lg font-semibold">
                  {isLogin ? "Sign In" : "Create Account"}
                </span>
              </button>
            </div>

            <div className="divider mt-6">or</div>

            <div className="text-center">
              <button
                type="button"
                className="text-primary hover:text-primary-focus font-medium transition-colors duration-200 hover:underline"
                onClick={() => setIsLogin((value) => !value)}
              >
                {!isLogin 
                  ? "Already have an account? Sign in" 
                  : "New to DevTinder? Create an account"
                }
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-8 text-base-content/60">
          <p className="text-sm">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login