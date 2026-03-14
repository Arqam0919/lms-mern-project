import React from 'react';
import { AuthProvider } from './context/AuthContext';
import NavBar from './components/NavBar';
import AppRoutes from './routes/AppRoutes';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <NavBar />
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
