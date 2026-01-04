 import React from 'react'
import Form from './pages/form'
import Home from './pages/home'
import { Route, Routes } from 'react-router-dom'


 function App() {
   return (
     <div>

    <Routes>
      <Route path="/" element={<Form />} />
      <Route path="/home" element={<Home />} />
    </Routes>

     </div>
   )
 }
 
 export default App
 