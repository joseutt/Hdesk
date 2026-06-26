// api/authService.js
import axios from 'axios';
import messaging from '@react-native-firebase/messaging';
import { apiURL } from './apiGlobal';

export const login = async (username, password) => {
  const _apiURL = `${apiURL}/api/Users/login`;

  try {
    const response = await axios.post(_apiURL, {
      idUSer: username,
      clave: password
    });

    // Extraer datos del usuario
    const { idtusuarios, mpio, nivel, iddepto, nombre } = response.data.user;
    console.log("olis", response.data.user);
    //Obtener y enviar el token de notificación
    const fcmToken = await obtenerTokenNotificacion();
    if (fcmToken) {
      await enviarTokenATuBackend(idtusuarios, fcmToken, 'Android');
    }

    // Retorna los datos del usuario al proveedor de autenticación
    return { idtusuarios, mpio, nivel, iddepto, nombre };
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Login fallido');
  }
};

const obtenerTokenNotificacion = async () => {
  try {
    const authStatus = await messaging().requestPermission();
    const enabled = authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
                    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      const fcmToken = await messaging().getToken();
      //console.log('Token del dispositivo:', fcmToken);
      return fcmToken;
    } else {
      console.log('Permiso de notificación denegado.');
      return null;
    }
  } catch (error) {
    console.error('Error al obtener el token de notificación:', error);
    return null;
  }
};

const enviarTokenATuBackend = async (userId, notificationToken, device) => {
  try {
    const response = await fetch(`${apiURL}/api/FCM/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userId,
        notificationToken,
        device,
      }),
    });
    const data = await response.json();
    console.log('Token enviado al backend:', data);
  } catch (error) {
    console.error('Error al enviar el token al backend:', error);
  }
};



/*
import axios from 'axios';
import { apiURL } from './apiGlobal';

//import { useAPI } from '../context/APIContext';


export const login = async (username, password) => {
  // utilización del contexto api aquí dentro
  //const { apiIP, setApiIP } = useAPI();
  
  const _apiURL = `${apiURL}/api/Users/login`; //junto variable global con endPoint

  try {
    const response = await axios.post(_apiURL, {
        idUSer: username,  // Hardcoded values instead of variables
        clave: password
    });

    const { idtusuarios, mpio, nivel, iddepto, nombre } = response.data.user;   
    //solo dios sabe por que funciona con data
    //response.data es la raiz del object que regresa axios
    //user el arreglo que esta en api

    //console.log(response.data);
    return { idtusuarios, mpio, nivel, iddepto, nombre  }; //estp se pasa al provedor de auth
  } catch (error) {
    
    throw new Error(error.response?.data?.message || 'Login fallido');
  }
};


*/