
import './App.css';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Users } from './features/users/users';
import Unauthorized from './components/Unauthorized';

import RequireAuth from './features/auth/RequireAuth';

import EditUsers from './features/users/editUsers';
import Login from './features/auth/Login';
import React, { Suspense } from 'react';

const Dashboard=React.lazy(()=>import("./features/dashboard/Dashboard"))
function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<Login/>}></Route>
       <Route path="/dashboard" element={<Suspense fallback={<div>loading...</div>}><Dashboard /></Suspense>}></Route>
      <Route path="/users" element={<RequireAuth allowedRoles={['user','manager']}><Users /></RequireAuth>}></Route>
      <Route path="/users/edit/:id" element={<RequireAuth allowedRoles={['manager']}><EditUsers/></RequireAuth>}></Route>
      <Route path="/unauthorized" element={<Unauthorized/>} />
  </Routes >
  );
}

export default App;
