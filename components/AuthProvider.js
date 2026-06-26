// components/AuthProvider.js
import React, { createContext, useContext, useReducer, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { login as apiLogin } from '../api/authService';

const AuthContext = createContext();

const initialState = {
  isAuthenticated: false,
  idtusuarios: null,
  mpio: null,
  nivel: null,
  iddepto: null,
  nombre: null,
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        isAuthenticated: true,
        idtusuarios: action.payload.idtusuarios,
        mpio: action.payload.mpio,
        nivel: action.payload.nivel,
        iddepto: action.payload.iddepto,
        nombre: action.payload.nombre,
      };
    case 'LOGOUT':
      return { ...initialState };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = async (username, password) => {
    try {
      const { idtusuarios, mpio, nivel, iddepto, nombre } = await apiLogin(username, password);

      // Guardar usuario y clave en AsyncStorage
      await AsyncStorage.setItem('idtusuarios', idtusuarios);
      await AsyncStorage.setItem('clave', password);
      await AsyncStorage.setItem('mpio', mpio);
      await AsyncStorage.setItem('nivel', nivel);
      await AsyncStorage.setItem('iddepto', iddepto);
      await AsyncStorage.setItem('nombre', nombre);

      dispatch({
        type: 'LOGIN',
        payload: { idtusuarios, mpio, nivel, iddepto, nombre },
      });
    } catch (error) {
      console.error('Login fallido:', error.message);
      throw error;
    }
  };

  const logout = async () => {
    await AsyncStorage.multiRemove([
      'idtusuarios',
      'clave',
      'mpio',
      'nivel',
      'iddepto',
      'nombre',
    ]);
    dispatch({ type: 'LOGOUT' });
  };

  const validateSession = async () => {
    const idtusuarios = await AsyncStorage.getItem('idtusuarios');
    const clave = await AsyncStorage.getItem('clave');
  
    if (idtusuarios && clave) {
      try {
        // Intentar hacer login con las credenciales almacenadas
        const response = await apiLogin(idtusuarios, clave);
  
        // Log de la respuesta para depuración
        //console.log('Respuesta del login:', response);
  
        // Verificar que la respuesta tenga los datos esperados
        if (response && response.mpio && response.nivel && response.iddepto && response.nombre) {
          const { mpio, nivel, iddepto, nombre } = response;
          dispatch({
            type: 'LOGIN',
            payload: { idtusuarios, mpio, nivel, iddepto, nombre },
          });
        } else {
          // Si los datos esperados no están presentes, logout
          //console.error('Datos de usuario incompletos en la respuesta:', response);
          await logout();
        }
      } catch (error) {
        //console.error('Error al validar sesión:', error.message);
        await logout();
      }
    } else {
      // Si no hay credenciales almacenadas, logout
      await logout();
    }
  };

  // Validar la sesión cuando se cargue la app
  useEffect(() => {
    validateSession();
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);





// import React, { createContext, useContext, useReducer } from 'react';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { login as apiLogin } from '../api/authService';

// const AuthContext = createContext();

// const initialState = {
//   isAuthenticated: false,
  
//   idtusuarios: null,
//   mpio: null,
//   nivel: null,
//   iddepto: null,
//   nombre: null
// };

// const authReducer = (state, action) => {
//   switch (action.type) {
//     case 'LOGIN':
//       return {
//         ...state,
//         isAuthenticated: true,
     
//         idtusuarios: action.payload.idtusuarios,
//         mpio: action.payload.mpio,
//         nivel: action.payload.nivel,
//         iddepto: action.payload.iddepto,
//         nombre: action.payload.nombre
//       };
//     case 'LOGOUT':
//       return {
//         ...initialState,
//       };
//     default:
//       return state;
//   }
// };

// export const AuthProvider = ({ children }) => {
//   const [state, dispatch] = useReducer(authReducer, initialState);

//   const login = async (username, password) => {
//     try {
//       const {  idtusuarios, mpio, nivel, iddepto, nombre } = await apiLogin(username, password);

     
//       await AsyncStorage.setItem('idtusuarios', idtusuarios);
//       await AsyncStorage.setItem('mpio', mpio);
//       await AsyncStorage.setItem('nivel', nivel);
//       await AsyncStorage.setItem('iddepto', iddepto);
//       await AsyncStorage.setItem('nombre', nombre);

//       dispatch({ type: 'LOGIN', payload: {  idtusuarios, mpio, nivel, iddepto, nombre } });
//       //return (nivel); // si el login es correcto, se procede almacernar los datos en local
//     } catch (error) {
//       console.error('Login failed:', error.message);
//       throw error;
//     }
//   };

//   const logout = async () => { //una vez deslogues se eliminan los datos de local
//     await AsyncStorage.multiRemove([
    
//       'idtusuarios',
//       'mpio',
//       'nivel',
//       'iddepto',
//       'nombre',
//     ]);
//     dispatch({ type: 'LOGOUT' });
//   };

//   return (
//     <AuthContext.Provider value={{ ...state, login, logout }}>
//       {children}
//     </AuthContext.Provider>//nos ayuda a enpacar el objeto que nesita los datos en app.js esta el contexto sobre el appmain
//   );
// };

// export const useAuth = () => useContext(AuthContext);
