import { Routes, Route } from 'react-router-dom';
import React from 'react'
import Navbar from './components/Navbar'
import AddInventory from './pages/addInventory'
import Home from './pages/home';
import AddShelf from './pages/addShelf';

function App() {
  return (
    <div>
      <Navbar />
      <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/addInventory' element={<AddInventory/>}/>
          <Route path='/addShelf' element={<AddShelf /> } />
        </Routes>
      </main>

    </ div>
    
  )
}

export default App