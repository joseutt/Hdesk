// import React, { useState, useEffect } from 'react';
// import { View,Button, TextInput, ScrollView, TouchableOpacity, Text, StyleSheet, ActivityIndicator} from 'react-native';
// import ModalSelector from 'react-native-modal-selector';
// import { CheckBox } from 'react-native-elements';
// import BackgroundTimer from 'react-native-background-timer'; //para que el contador actue en segundo plano

// const TiketStep2 = ({navigation}) => {
 
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [selectedOption, setSelectedOption] = useState('');
//   const options = ['Rojo', 'Azul', 'Verde'];
//   const [selectTipoServicio, setTipoServicio] = useState('Selecciona');
//   const [selectEquipo, setEquipo] = useState('Selecciona');
//   const [selectPrioridad, setPrioridad] = useState('Selecciona');
//   const [selectMunicipio, setMunicipio] = useState('Selecciona');
//   const [selectArea, setArea] = useState('Selecciona');

//   //Esto es para el contador
//   const [seconds, setSeconds] = useState(0); // Estado para los segundos
//   const [minutes, setMinutes] = useState(0); // Estado para los minutos
//   const [isRunning, setIsRunning] = useState(false); // Estado para saber si está corriendo
//   const [timerId, setTimerId] = useState(null); // Estado para el ID del temporizador

//   useEffect(() => {
//     if (isRunning) {
//       // Usar BackgroundTimer para temporizador en segundo plano
//       const intervalId = BackgroundTimer.setInterval(() => {
//         setSeconds(prevSeconds => {
//           if (prevSeconds === 59) {
//             setMinutes(prevMinutes => prevMinutes + 1); // Incrementa los minutos
//             return 0; // Reinicia los segundos a 0
//           } else {
//             return prevSeconds + 1; // Incrementa los segundos
//           }
//         });
//       }, 1000); // Cada segundo

//       // Almacenar el ID del temporizador
//       setTimerId(intervalId);
//     } else if (timerId) {
//       // Limpiar el temporizador si ya está corriendo
//       BackgroundTimer.clearInterval(timerId);
//       setTimerId(null);
//     }

//     return () => {
//       if (timerId) {
//         BackgroundTimer.clearInterval(timerId); // Limpiar el temporizador cuando el componente se desmonte
//       }
//     };
//   }, [isRunning, timerId]);

//   const handleStartStop = () => {
//     setIsRunning(!isRunning); // Cambiar entre iniciar/detener
//   };

//   const handleReset = () => {
//     setIsRunning(false); // Detener el contador
//     setSeconds(0); // Reiniciar los segundos a 0
//     setMinutes(0); // Reiniciar los minutos a 0
//     if (timerId) {
//       BackgroundTimer.clearInterval(timerId); // Limpiar el temporizador en segundo plano
//       setTimerId(null);
//     }
//   };

//   //LO DE ARRIBA ES PARA EL CONTADOR

//   const [isChecked, setIsChecked] = useState(false);

//   const TipoServicio = [
//     { key: 1, label: 'Servicio 1' },
//     { key: 2, label: 'Servicio 2' },
//     { key: 3, label: 'Servicio 3' },
//   ];

//   const Equipo = [
//     { key: 1, label: 'Equipo 1' },
//     { key: 2, label: 'Equipo 2' },
//     { key: 3, label: 'Equipo 3' },
//   ];

//   const Prioridad = [
//     { key: 1, label: 'Alta' },
//     { key: 2, label: 'Media' },
//     { key: 3, label: 'Baja' },
//   ];

//   const Municipio = [
//     { key: 1, label: 'MX' },
//     { key: 2, label: 'TJ' },
//     { key: 3, label: 'EN' },
//     { key: 4, label: 'TE' },
//     { key: 5, label: 'RO' },
//     { key: 6, label: 'SQ' },
//     { key: 7, label: 'SF' },
//     { key: 8, label: 'Todos' },
//   ];

//   const Area = [
//     { key: 1, label: 'Gestion y Monitores' },
//     { key: 2, label: 'Radios' },
//     { key: 3, label: 'Informatica' },
//     { key: 4, label: 'Red de Trasnporte' },
//     { key: 5, label: 'Video Vigilancia' },
//     { key: 6, label: 'Todos' },
//   ];

//   // Main handler for the sign up process
//   const handleSignUp = async () => {
//     setIsLoading(true);
//     setError('');
//   };

//   const Back = () => {
//     navigation.navigate('MainTec');
//   }

//   return (
    
//     <ScrollView contentContainerStyle={styles.container}>
//       <TouchableOpacity onPress={Back}>
//         <Text style={styles.loginLink} >
//           Atras
//         </Text>
//       </TouchableOpacity>
      
//       <View style={styles.radiusContainer}>
//         <Text>Número de solicitud: </Text>
//         <Text>Estatus: </Text>
//         <Text>Prioridad: </Text>
//       </View>
      
//       <Text style={styles.title}>Datos del reportante</Text>
      
//       <View style={styles.inputGroup}>
//         <View style={styles.radiusContainer}>
//           <Text>Fecha: 05/09/2024 </Text>
//           <Text>Extensión: </Text>
//           <Text>Municipio: MX</Text>
//           <Text>Usuario: </Text>
//           <Text>Área: </Text>
//           <Text>Departamento: </Text>
//         </View>
        

//         <Text>Tipo de servicio: </Text>
//         <ModalSelector data={TipoServicio} initValue={selectTipoServicio} onChange={(option) => setTipoServicio(option.label)} style={styles.input}></ModalSelector>
        
//         <Text>Equipo</Text>
//         <ModalSelector data={Equipo} initValue={selectEquipo} onChange={(option) => setEquipo(option.label)} style={styles.input}></ModalSelector>
//         <Text>Prioridad</Text>
//         <ModalSelector data={Prioridad} initValue={selectPrioridad} onChange={(option) => setPrioridad(option.label)} style={styles.input}></ModalSelector>
//         <Text>Municipio</Text>
//         <ModalSelector data={Municipio} initValue={selectMunicipio} onChange={(option) => setMunicipio(option.label)} style={styles.input}></ModalSelector>
//         <Text>Area</Text>
//         <ModalSelector data={Area} initValue={selectArea} onChange={(option) => setArea(option.label)} style={styles.input}></ModalSelector>
//         <Text>ISO
//           <CheckBox
//             checked={isChecked}
//             onPress={() => setIsChecked(!isChecked)}
//             style={styles.checkBox}
//             //containerStyle={styles.checkboxContainer}
//             //textStyle={styles.label}
//             //checkedColor="#6200ee"
//           />
//         </Text>

//         <Text style={styles.timeText}>
//         {minutes} m {seconds} s
//       </Text>
//       <Button
//         title={isRunning ? 'Detener' : 'Iniciar'}
//         onPress={handleStartStop}
//       />
//       <View style={styles.spacing} />
//       <Button
//         title="Reiniciar"
//         onPress={handleReset}
//       />

//         <Text></Text>
//         <Text>Notas</Text>
//         <TextInput
//           style={styles.input}
//           //autoCapitalize="words"
//         />

//       </View>
//       {/* <TouchableOpacity style={styles.signUpButton} activeOpacity={0.8} onPress={handleSignUp} disabled={isLoading}>
//         {isLoading ? <ActivityIndicator size="small" color="#ffffff" /> : <Text style={styles.buttonText}>Sign Up</Text>}
//       </TouchableOpacity>
//       {error ? <Text style={{ color: 'red' }}>{error}</Text> : null} */}
//     </ScrollView>
//   );
// };

// const styles = StyleSheet.create({
//     spacing: {
//         height: 20,
//       },
//     timeText: {
//     fontSize: 48,
//     marginBottom: 20,
//   },
//   checkBox:{
//     flexGrow: 1,
//   },
//   container: {
//     flexGrow: 1,
//     justifyContent: 'flex-start',
//     padding: 40,
//     backgroundColor: '#fff',
//     paddingTop: 50, 
//   },
//   title: {
//     alignItems: 'center',
//     fontSize: 24,
//     fontWeight: 'bold',
//     marginBottom: 20,
//   },
//   inputGroup: {
//     width: '100%',
//     marginBottom: 20,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 4,
//     padding: 10,
//     marginBottom: 10,
//     backgroundColor: '#f9f9f9',
//   },
//   radiusContainer: {
//     borderWidth: 1,
//     borderColor: '#ccc',
//     borderRadius: 4,
//     padding: 10,
//     marginBottom: 10,
//   },
//   signUpButton: {
//     backgroundColor: '#4CAF50', 
//     borderRadius: 20,
//     paddingVertical: 10,
//     paddingHorizontal: 20,
//     width: '100%',
//     alignItems: 'center',
//     marginBottom: 10, 
//   },
//   buttonText: {
//     color: '#fff',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   loginLink: {
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginBottom: 20,
//     color: '#007AFF', 
//     textAlign: 'right',
//   },
// });

// export default TiketStep2;

import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import BackgroundTimer from 'react-native-background-timer';

const TiketStep2 = () => {
    
    const [secondsLeft, setSecondsLeft] = useState(3601);
  const [timerOn, setTimerOn] = useState(false);
  // Runs when timerOn value changes to start or stop timer
  useEffect(() => {
    if (timerOn) startTimer();
    else BackgroundTimer.stopBackgroundTimer();
    return () => {
      BackgroundTimer.stopBackgroundTimer();
    };
  }, [timerOn]);

  const startTimer = () => {
    BackgroundTimer.runBackgroundTimer(() => {
      setSecondsLeft(secs => {
        if (secs > 0) return secs - 1
        else return 0
      })
    }, 1000)
  }

  // Checks if secondsLeft = 0 and stop timer if so
useEffect(() => {
    if (secondsLeft === 0) BackgroundTimer.stopBackgroundTimer()
  }, [secondsLeft])

  const clockify = () => {
    let hours = Math.floor(secondsLeft / 60 / 60)
    let mins = Math.floor((secondsLeft / 60) % 60)
    let seconds = Math.floor(secondsLeft % 60)
    let displayHours = hours < 10 ? `0${hours}` : hours
    let displayMins = mins < 10 ? `0${mins}` : mins
    let displaySecs = seconds < 10 ? `0${seconds}` : seconds
    return {
      displayHours,
      displayMins,
      displaySecs,
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.time}>
        {clockify().displayHours} Hours {clockify().displayMins} Mins{" "}
        {clockify().displaySecs} Secs
      </Text>
      <Button
        title="Start/Stop"
        onPress={() => setTimerOn(timerOn => !timerOn)}
      />
    </View>
  )

};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeText: {
    fontSize: 48,
    marginBottom: 20,
  },
  spacing: {
    height: 20,
  },
});

export default TiketStep2;
