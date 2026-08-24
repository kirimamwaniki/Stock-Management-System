import { Routes, Route } from 'react-router-dom';
import React from 'react';
import { Navigate } from 'react-router-dom';

import AddInventory from './pages/addInventory';
import Home from './pages/home';
import AddBox from './pages/addBox';
import CaseNo from './pages/caseNumbers';
import Modification from './pages/modifyPart';
import AddCase from './pages/addCase';
import Login from './pages/login';
import ProtectedRoutes from './components/ProtectedRoute';
import Compartments from './pages/compartments';
import FloorPage from './pages/floorPage';
import CreateUser from './pages/createUser';
import UserPage from './pages/userPage';
import Company from './pages/companys';
import Install from './pages/guides/installApp';
import Guide from './pages/Guide';

function App() {
  return (
    <div>
      <main className='main-content'>
        <Routes>
          <Route
          path="/"
          element={<Navigate to="/Login" replace />}
          />
          <Route path='/Login' element={<Login />} 
          />

          <Route path='/companies' 
          element={<Company />} />

          <Route path='/UserCreation' 
          element={<UserPage />}
          />

          <Route 
            path='/Compartments' element={< Compartments />}
          />

          <Route path='/guide'
          element={< Guide />} />
          
          <Route path='/installapp'
          element={< Install />} />

          <Route 
          path='/floor/:floor_no' element={<FloorPage />}
          />
          
          <Route path='/addInventory' element={
            <ProtectedRoutes>
              <AddInventory/>
            </ProtectedRoutes>
            }/>

          <Route path='/addBox/:floor_no' element={
            <ProtectedRoutes>
            <AddBox /> 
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