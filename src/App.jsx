import { useState } from 'react'

import './App.css'
import Student from './Components/Student'
import Procom from './Components/PropCom'
import Conditionalcom from './Components/Conditioncom'
import Twowaybind from'./Components/Twowaybind'
import LOcalStorage from'./Components/LocalStorage'

// import { BrowserRouter } from 'react-router'
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom'
import Apiinteg from './Components/Apiinteg'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <h1>Hello React</h1>
     <Student/>

    <Procom name={"amamam"} desc={"qwqwqw"}/>
    <Conditionalcom isLoggedIn={true}/>
    <Twowaybind/>
    <LOcalStorage/>

     <h1>Hello World</h1> */}
     <div>
      <BrowserRouter>
      <nav>
        <Link to={'/student'}>Student||</Link>
        <Link to={'/pro'}>ProCom||</Link>
        <Link to={'/conditional'}>ConditionalCom||</Link>
        <Link to={'/twoway'}>Twowaybind||</Link>
        <Link to={'/localstore'}>LocalStorage||</Link>
        <Link to={'/apiinteg'}>Apiinteg</Link>
      </nav>

      <Routes>
        <Route path='/student' element={<Student/>}/>
        <Route path='/pro' element={<Procom name={"sdfsdf"} desc={"abcabc"}/>}></Route>
        <Route path='/conditional' element={<Conditionalcom/>}/>
        <Route path='/twoway' element={<Twowaybind/>}/>
        <Route path='/localstore' element={<LOcalStorage/>}/>
        <Route path='/apiinteg' element={<Apiinteg/>}/>

      </Routes>
      </BrowserRouter>
     </div>

     

    
    </>
  )
}

export default App

