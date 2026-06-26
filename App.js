// App.js
import React, { useEffect } from 'react';
import { Alert, PermissionsAndroid, Platform } from 'react-native';
import messaging from '@react-native-firebase/messaging';
import Navigation from './Navigation.js';
import { LanguageProvider } from './context/LanguageContext.js';
import { AuthProvider } from './components/AuthProvider.js';

const App = () => {
  // Función para solicitar permisos de notificación en Android 13 o superior
  const requestNotificationPermission = async () => {
    if (Platform.OS === 'android' && Platform.Version >= 33) { // Android 13+
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
          {
            title: 'Permiso para Notificaciones',
            message: 'Esta aplicación necesita permisos para enviarte notificaciones.',
            buttonNeutral: 'Preguntar más tarde',
            buttonNegative: 'Cancelar',
            buttonPositive: 'Aceptar',
          }
        );
        if (granted === PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Permiso de notificaciones otorgado');
        } else {
          console.log('Permiso de notificaciones denegado');
        }
      } catch (err) {
        console.warn('Error solicitando permiso de notificaciones:', err);
      }
    }
  };

  useEffect(() => {
    // Solicitar permisos de notificación en Android 13+ al iniciar la app
    requestNotificationPermission();

    // Suscribirse a mensajes en primer plano
    const unsubscribe = messaging().onMessage(async remoteMessage => {
      console.log('Notificación recibida en primer plano:', remoteMessage);
      if (remoteMessage.notification) {
        const { title, body } = remoteMessage.notification;
        Alert.alert(title, body);
      }
    });

    // Manejar mensajes en segundo plano
    messaging().setBackgroundMessageHandler(async remoteMessage => {
      console.log('Notificación recibida en segundo plano:', remoteMessage);
    });

    return unsubscribe;
  }, []);

  return (
    <AuthProvider>
      <LanguageProvider>
        <Navigation />
      </LanguageProvider>
    </AuthProvider>
  );
};

export default App;


// import React, { useEffect } from 'react';
// import { Alert } from 'react-native';
// import messaging from '@react-native-firebase/messaging';
// import Navigation from './Navigation.js';
// import { LanguageProvider } from './context/LanguageContext.js';
// import { AuthProvider, useAuth } from './components/AuthProvider.js';

// const App = () => {
//   useEffect(() => {
//     const unsubscribe = messaging().onMessage(async remoteMessage => {
//       console.log('Notificación recibida en primer plano:', remoteMessage);
//       if (remoteMessage.notification) {
//         const { title, body } = remoteMessage.notification;
//         Alert.alert(title, body);
//       }
//     });

//     messaging().setBackgroundMessageHandler(async remoteMessage => {
//       console.log('Notificación recibida en segundo plano:', remoteMessage);
//     });

//     return unsubscribe;
//   }, []);

//   return (
//     <AuthProvider>
//       <LanguageProvider>
//         <Navigation />
//       </LanguageProvider>
//     </AuthProvider>
//   );
// };

// export default App;


// import React, { useEffect } from 'react';
// import { Alert } from 'react-native';
// import messaging from '@react-native-firebase/messaging';
// import Navigation from './Navigation.js';
// import { LanguageProvider } from './context/LanguageContext.js';
// import { AuthProvider } from './components/AuthProvider.js';

// const App = () => {
//     useEffect(() => {
//         // Manejo de notificaciones en primer plano
//         const unsubscribe = messaging().onMessage(async remoteMessage => {
//             console.log('Notificación recibida en primer plano:', remoteMessage);
//             if (remoteMessage.notification) {
//                 const { title, body } = remoteMessage.notification;
//                 Alert.alert(title, body);
//             }
//         });
//         obtenerTokenNotificacion();

//         // Configuración para manejar notificaciones en segundo plano (automático en Firebase)
//         messaging().setBackgroundMessageHandler(async remoteMessage => {
//             console.log('Notificación recibida en segundo plano:', remoteMessage);
//         });

//         return unsubscribe;

//     }, []);

//     const obtenerTokenNotificacion = async () => {
//         try {
//           const authStatus = await messaging().requestPermission();
//           const enabled = authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
//                           authStatus === messaging.AuthorizationStatus.PROVISIONAL;
      
//           if (enabled) {
//             const fcmToken = await messaging().getToken();
//             console.log('Token del dispositivo:', fcmToken);
//             return fcmToken;
//           } else {
//             console.log('Permiso de notificación denegado.');
//             return null;
//           }
//         } catch (error) {
//           console.error('Error al obtener el token de notificación:', error);
//           return null;
//         }
//       };

//     return (
//         <AuthProvider>
//             <LanguageProvider>
//                 <Navigation />
//             </LanguageProvider>
//         </AuthProvider>
//     );
// };

// export default App;


// import React, { useEffect, useState } from 'react';
// import { View, Text, Alert, Button, Clipboard, AppState, PermissionsAndroid, Platform } from 'react-native';
// import messaging from '@react-native-firebase/messaging';
// import Navigation from './Navigation.js'; // Importa la navegación
// import { LanguageProvider } from './context/LanguageContext.js'; // Language context provider
// import { AuthProvider } from './components/AuthProvider.js';

// const pedirPermisos = async () => {
//     try {
//         if (Platform.OS === 'android') {
//             const granted = await PermissionsAndroid.request(
//                 PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
//                 {
//                     title: 'Permiso de Notificaciones',
//                     message: 'Esta aplicación necesita acceso a las notificaciones.',
//                     buttonNegative: 'Cancelar',
//                     buttonPositive: 'Aceptar',
//                 },
//             );

//             if (granted === PermissionsAndroid.RESULTS.GRANTED) {
//                 console.log('Permiso de notificaciones concedido');
//             } else {
//                 console.log('Permiso de notificaciones denegado');
//             }
//         }
//     } catch (err) {
//         console.warn(err);
//     }
// };

// const App = () => {
//     const [token, setToken] = useState('');
//     const [notification, setNotification] = useState(null);

//     useEffect(() => {
//         const requestUserPermission = async () => {
//             const authStatus = await messaging().requestPermission();
//             const enabled =
//                 authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
//                 authStatus === messaging.AuthorizationStatus.PROVISIONAL;

//             if (enabled) {
//                 console.log('Permiso de notificación otorgado.');

//                 const fcmToken = await messaging().getToken();
//                 console.log('Token del dispositivo:', fcmToken);
//                 setToken(fcmToken);

//                 enviarTokenATuBackend(fcmToken);
//             } else {
//                 console.log('Permiso de notificación denegado.');
//             }
//         };

//         requestUserPermission();

//         // Manejo de notificaciones en primer plano
//         const unsubscribe = messaging().onMessage(async remoteMessage => {
//             console.log('Notificación recibida en primer plano:', remoteMessage);
//             setNotification({
//                 title: remoteMessage.notification.title,
//                 body: remoteMessage.notification.body
//             });

//             Alert.alert(remoteMessage.notification.title, remoteMessage.notification.body);
//         });

//         // Configura el manejador de mensajes en segundo plano
//         messaging().setBackgroundMessageHandler(async remoteMessage => {
//             console.log('Notificación recibida en segundo plano:', remoteMessage);
//             setNotification({
//                 title: remoteMessage.notification.title,
//                 body: remoteMessage.notification.body
//             });
//         });

//         return unsubscribe;
//     }, []);

//     const enviarTokenATuBackend = async (token) => {
//         try {
//             const response = await fetch('http://tu-backend.com/api/save-token', {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                 },
//                 body: JSON.stringify({ token }),
//             });

//             const data = await response.json();
//             console.log('Token enviado al backend:', data);
//         } catch (error) {
//             console.error('Error al enviar el token al backend:', error);
//         }
//     };

//     const copiarTokenAlPortapapeles = () => {
//         Clipboard.setString(token);
//         Alert.alert('Token copiado', 'El token ha sido copiado al portapapeles');
//     };

//     return (
//         <AuthProvider>
//             <LanguageProvider>
//                 <Navigation />
//             </LanguageProvider>
//         </AuthProvider>
//     );
// };

// export default App;


