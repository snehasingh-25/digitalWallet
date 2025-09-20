import React from 'react'
import Signup from './pages/Signup'
import Signin from './pages/Signin'
import Dashboard from './pages/Dashboard'
import SendMoney from './pages/SendMoney'
import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";
import Profile from './pages/Profile'
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
            <Route path="/signup" element={<Signup/>}/>
            <Route path="/signin" element={<Signin/>}/>
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/send" element={<SendMoney/>}/>
            <Route path='/profile' element={<Profile/>}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
