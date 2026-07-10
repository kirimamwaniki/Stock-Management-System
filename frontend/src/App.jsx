import { Routes, Route } from 'react-router-dom';
import React from 'react';
import AddInventory from './pages/addInventory';
import Home from './pages/home';
import AddShelf from './pages/addShelf';
import CaseNo from './pages/caseNumbers';
import Modification from './pages/modifyPart';
import AddCase from './pages/addCase';
import Login from './pages/login';
import ProtectedRoutes from './components/ProtectedRoute';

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