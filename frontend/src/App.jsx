import { Routes, Route } from 'react-router-dom';
import React from 'react'
import Navbar from './components/Navbar'
import AddInventory from './pages/addInventory'
import Home from './pages/home';
import AddShelf from './pages/addShelf';
import CaseNo from './pages/caseNumbers';
import Modification from './pages/modifyPart';
import AddCase from './pages/addCase';
import "./css/buttons.css"

function App() {
  return (
    <div>
      <Navbar />
      <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/addInventory' element={<AddInventory/>}/>
          <Route path='/addShelf' element={<AddShelf /> } />
          <Route path='/caseNo' element={<CaseNo />} />
          <Route path='/modify' element={<Modification />} />
          <Route path='/addCase' element={<AddCase />} />
        </Routes>
      </main>

    </ div>
    
  )
}

export default App