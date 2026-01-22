import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './components/LoginPage'
import HomePage from './pages/HomePage'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navigate to='/login' />} />
        <Route path='/login' element={<LoginPage onLogin={() => setIsLoggedIn(true)}/>}/>
        <Route path='/home' element={
            isLoggedIn ? <HomePage onLogout={() => setIsLoggedIn(false)}/> : <Navigate to='/login'/>
          }/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
