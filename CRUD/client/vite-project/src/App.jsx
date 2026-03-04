
import './App.css'
import Register from './pages/Register'
import Login from './pages/Login'
import Profile from './pages/Profile'
import Navbar from './component/Navbar'
import {BrowserRouter,Routes,Route,} from 'react-router-dom'

function App() {
  

  return (
    <>
    <BrowserRouter>
        
      <Navbar/>


    <Routes>
        <Route  path='/' element={<Register/>}/>
         <Route  path='/login' element={<Login/>}/>
          <Route  path='/profile' element={<Profile/>}/>


    </Routes>
    
    </BrowserRouter>
     
    </>
  )
}

export default App
