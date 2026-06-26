//Esta screen aparece en el admin
import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Asegúrate de importar axios para hacer solicitudes HTTP
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal } from 'react-native';
import { useLanguage } from '../context/LanguageContext'; // Importa el contexto de idioma
import { translations } from '../language/translations'; // Importa las traducciones
import { apiURL } from '../api/apiGlobal'; 

const TechniciansScreen = ({ navigation }) => {
    const { language } = useLanguage(); // Obtén el idioma actual
    const texts = translations[language].techniciansScreen; // Obtén las traducciones para esta pantalla
  
    const [modalVisible, setModalVisible] = useState(false);
    const [selectedNota, setSelectedNota] = useState(null); // Cambiado a selectedNota en lugar de selectedTecnico
    const [notas, setNotas] = useState([]); // Estado para almacenar las notas
    const [loading, setLoading] = useState(true); // Estado de carga
    const [error, setError] = useState(null); // Estado de error
  
    // Función para obtener notas desde la API
    const fetchNotas = async () => {
      try {
        const response = await axios.get(`${apiURL}/api/Notas`); // Cambia la URL por la de tu API
        if (response.data && response.data.data) {
          // Mapeamos solo el array `data` de la respuesta
          const mappedNotas = response.data.data.map(item => ({
            idTNotas: item.idTNotas,
            idSolicitud: item.idSolicitud,
            nota: item.nota,
          }));
          setNotas(mappedNotas); // Asigna las notas obtenidas al estado
          setLoading(false); // Desactiva el estado de carga
        } else {
          throw new Error("Invalid API response");
        }
      } catch (error) {
        console.error("Error fetching notes:", error);
        setError("Error fetching notes"); // Maneja el error
        setLoading(false); // Desactiva el estado de carga
      }
    };
  
    useEffect(() => {
      fetchNotas(); // Llama a la función para obtener las notas al montar el componente
    }, []);
  
    const openModal = (nota) => {
      setSelectedNota(nota); // Cambiado a nota
      setModalVisible(true);
    };
  
    const closeModal = () => {
      setSelectedNota(null);
      setModalVisible(false);
    };
  
    if (loading) {
      return <Text>{texts.loadingText}</Text>; // Muestra un mensaje de carga mientras se obtienen los datos
    }
  
    if (error) {
      return <Text>{texts.errorText}</Text>; // Muestra un mensaje de error si falla la API
    }
  
    return (
      <ScrollView style={styles.container}>
        {notas.map((nota, index) => (
          <View key={index} style={styles.card}>
            <View style={styles.infoContainer}>
              <Text style={styles.text}>{texts.requestIdLabel}Solicitud: {nota.idSolicitud}</Text>
              <Text style={styles.text}>{texts.noteLabel}Nota: {nota.nota}</Text>
            </View>

          </View>
        ))}
  
        {/* Modal para mostrar detalles de la nota */}
        {selectedNota && (
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={closeModal}
          >
            <View style={styles.modalOverlay}>
              <View style={styles.modalContainer}>
                <Text style={styles.modalTitle}>{texts.detailsTitle}</Text>
                <Text style={styles.modalText}>{texts.requestIdLabel}Id: {selectedNota.idSolicitud}</Text>
                <Text style={styles.modalText}>{texts.noteLabel}Nota: {selectedNota.nota}</Text>
                <TouchableOpacity style={styles.button} onPress={closeModal}>
                  <Text style={styles.buttonText}>{texts.closeButtonText}</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        )}
      </ScrollView>
    );
  };
  //ESTO VA EN LA LINEA 73, ES EL BOTON DE DETAILS
  //<TouchableOpacity style={styles.button} onPress={() => openModal(nota)}>
   //<Text style={styles.buttonText}>{texts.detailsButtonText}</Text>
   //</TouchableOpacity>
  
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 16,
      backgroundColor: '#F9F9F9',
    },
    card: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 16,
      marginVertical: 8,
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 5,
      elevation: 3,
    },
    infoContainer: {
      flex: 1,
    },
    title: {
      fontSize: 16,
      fontWeight: 'bold',
      marginBottom: 4,
    },
    name: {
      fontSize: 14,
      fontWeight: 'bold',
      marginBottom: 2,
    },
    text: {
      fontSize: 14,
      marginBottom: 2,
      color: '#555',
    },
    button: {
      paddingVertical: 8,
      paddingHorizontal: 16,
      backgroundColor: '#E0E0E0',
      borderRadius: 6,
      marginVertical: 5,
    },
    buttonText: {
      fontSize: 14,
      color: '#000',
    },
    modalOverlay: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalContainer: {
      width: 300,
      padding: 20,
      backgroundColor: '#FFFFFF',
      borderRadius: 8,
      alignItems: 'center',
    },
    modalTitle: {
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 10,
      textAlign: 'center',
    },
    modalText: {
      fontSize: 16,
      marginBottom: 8,
      textAlign: 'center',
    },
  });
  
  export default TechniciansScreen;