import { Routes, Route } from 'react-router-dom';
import React from 'react'
import AddInventory from './pages/admin/addInventory';
import Home from './pages/admin/home';
import AddShelf from './pages/admin/addShelf';
import CaseNo from './pages/admin/caseNumbers';
import Modification from './pages/admin/modifyPart';
import AddCase from './pages/admin/addCase';
import Login from './pages/admin/login';
import ProtectedRoutes from './components/ProtectedRoute';
import HomePage from './pages/user/front';
import CasePage from './pages/user/casePage';

function App() {
  return (
    <div>
      <main className='main-content'>
        <Routes>
          <Route path='/Home' element={<Home />} />
          <Route path='/addInventory' element={<AddInventory/>}/>
          <Route path='/addShelf' element={<AddShelf /> } />
          <Route path='/caseNo' element={<CaseNo />} />
          <Route path='/modify' element={<Modification />} />
          <Route path='/addCase' element={<AddCase />} />
          <Route path='/' element={<Login />} />
          <Route path='/welcome' element={<HomePage />} />
          <Route path='/cases' element={<CasePage />} />
          <Route
            path="/Home"
            element={
                <ProtectedRoutes>
                    <Home />
                </ProtectedRoutes>
            }
          />
        </Routes>
      </main>

    </ div>
    
  )
}

export default App