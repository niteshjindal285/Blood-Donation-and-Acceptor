import React from 'react'
import Login from './Login'
import { Route, Routes } from 'react-router-dom'
import Signup from './Signup'
import Box from './Box'
import Home from "./Home"
export default function Routing() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/SignIn" element={<Login />} />
        <Route path="/Home" element={<Home />} />
      </Routes>
    </>
  )
}
