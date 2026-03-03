import './App.css'
import { useState, useEffect } from 'react'
import { useLocation,Routes,Route } from 'react-router'
import MainPage from './pages/MainPage'
import HeaderPage from './pages/HeaderPage'
import NotFoundPage from './pages/NotFoundPage'
import AboutPage from './pages/AboutPage'


function App() {
  const location=useLocation();
  const [title,setTitle]=useState("Main page");

  useEffect(()=>{
    switch(location.pathname){
      case "/":
        setTitle("Main Page");
        break;
      case "/about":
        setTitle("About");
        break;
      default:
        setTitle("Not Found");
        break;
    }

  },[location.pathname])



  return (
    <>
    <HeaderPage title={title}/>
    <Routes>
      <Route path='/' element={<MainPage/>}/>
      <Route path='/about' element={<AboutPage/>}/>
      <Route path='/*' element={<NotFoundPage />} />
    </Routes>
    </>
  )
}

export default App
