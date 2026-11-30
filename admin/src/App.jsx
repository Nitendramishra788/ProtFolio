import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminRoutes from './routes/AdminRoutes';
import {Toaster } from "react-hot-toast";
import {AuthProvider} from "../src/context/AuthContext";
// import Sidebar from './component/Sidebar'
// import DashboardLayout from './layouts/DashboardLayout'

function App() {
  return (
    <AuthProvider>
      
    <BrowserRouter>
      <Toaster/>
      <Routes>
        <Route path="/admin/*" element={<AdminRoutes />} />
      </Routes>
    </BrowserRouter>

    </AuthProvider>
  );
}

export default App
