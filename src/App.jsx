import { Routes, Route } from 'react-router-dom'
import './App.css'
import Post from './pages/Post'
import PostShow from './pages/PostShow'
import Home from './pages/home'


function App() {

  return (
    <>
    <h1>Asyncthunk </h1>
    <Routes>
      <Route path='/' element={<Post/>}/>
      <Route path='/home' element={<Home/>}/>
      <Route path='/post/:id' element={<PostShow/>}/>

    </Routes>

    </>
  )
}

export default App
