import { Outlet, useNavigate } from "react-router-dom"
import Navbar from "./Navbar"
import Footer from "./Footer"
import { base_url } from "./utils/constants"
import axios from "axios"
import { useDispatch, useSelector } from "react-redux"
import { addUser } from "./utils/userSlice"
import { useEffect } from "react"

const Body = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const userData = useSelector((store) => store.user)

  const fetchUser = async () => {
    if (userData && Object.keys(userData).length > 0) return;
    try {
      const res = await axios.get(base_url + "/profile/view", {
        withCredentials: true,
      });
      dispatch(addUser(res.data));
    } catch (e) {
      if (e.response?.status === 401) navigate("/login");
      console.error(e);
    }
  };

  useEffect(() => {
    fetchUser()
  }, [])

  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}

export default Body
