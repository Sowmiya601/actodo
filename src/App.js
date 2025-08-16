import { BrowserRouter, Route, Routes } from "react-router-dom";
import Card from "./components/Card";
import Header from "./components/Header";
import TodoContainer from "./components/TodoContainer";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Landing from "./pages/Landing";
import { useState } from "react";



function App()
{

  const [users,setUsers]=useState(
    [
         {
            username:"sowmiya",
            password:"1234"

         }
])

  return(
  <div>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login users={users} setUsers={setUsers}/>}></Route>
        <Route path="/signup" element={<Signup users={users} setUsers={setUsers} />}></Route>
        <Route path="/landing" element={<Landing />}></Route>
      </Routes>
    </BrowserRouter>
  </div>
  )
}

export default App

