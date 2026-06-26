//context\AuthContext.js
import React, { createContext, useContext } from 'react';

// Crea el contexto
export const AuthContext = createContext();

const initialState = {
  isAuthenticated: false,
 
  mpio: localStorage.getItem('mpio') || null, 
  nivel: localStorage.getItem('nivel') || null,
  iddepto: localStorage.getItem('iddepto') || null, 
  nombre: localStorage.getItem('nombre') || null 

};



export const useAuth = () => useContext(AuthContext);