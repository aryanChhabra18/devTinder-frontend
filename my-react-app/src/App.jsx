import { Provider } from "react-redux"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import appStore from "./utils/appStore"
import Body from "./Body"
import Feed from "./Feed"
import Login from "./Login"
import Profile from "./Profile"
import Requests from "./Requests"
import Connections from "./Connections"

function App() {
  return (
    <Provider store={appStore}>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body />}>
            <Route index element={<Feed />} />
            <Route path="login" element={<Login />} />
            <Route path="profile" element={<Profile />} />
            <Route path="connections" element={<Connections />} />
            <Route path="pending-requests" element={<Requests />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  )
}

export default App