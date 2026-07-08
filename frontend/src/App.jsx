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
import HomePage from './pages/staff/front';
import CasePage from './pages/staff/casePage';

function App() {
  return (
    <div>
      <main className='main-content'>
        <Routes>
          <Route path='/Login' element={<Login />} />

          <Route path='/addInventory' element={
            <ProtectedRoutes>
              <AddInventory/>
            </ProtectedRoutes>
            }/>

          <Route path='/addShelf' element={
            <ProtectedRoutes>
            <AddShelf /> 
            </ProtectedRoutes>
          } />

          <Route path='/caseNo' element={
            <ProtectedRoutes>
              <CaseNo />
            </ProtectedRoutes>
            } />

          <Route path='/modify' element={
            <ProtectedRoutes>
              <Modification />
            </ProtectedRoutes>
            } />

          <Route path='/addCase' element={
            <ProtectedRoutes>
              <AddCase />
            </ProtectedRoutes>
            } />
            

          <Route path='/welcome' element={
              <HomePage />
            } />

          <Route path='/cases' element={
              <CasePage />
            } />

          <Route path="/Home"
            element={
                <ProtectedRoutes>
                    <Home />
                </ProtectedRoutes>
            }/>

        </Routes>
      </main>

    </ div>
    
  )
}

export default App