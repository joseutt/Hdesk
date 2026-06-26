import React, { useState, useEffect } from 'react';
import { View,StyleSheet ,Text, ScrollView, TouchableOpacity, Modal } from 'react-native';
import axios from 'axios';
import { useLanguage } from '../context/LanguageContext'; // Importa el contexto de idioma
import { translations } from '../language/translations'; // Importa las traducciones
import { apiURL } from '../api/apiGlobal';

const TechniciansScreen = ({ navigation }) => {
  const { language } = useLanguage(); // Obtén el idioma actual
  const texts = translations[language].techniciansScreen; // Obtén las traducciones para esta pantalla

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedUsuario, setSelectedUsuario] = useState(null); // Cambiado a selectedUsuario
  const [usuarios, setUsuarios] = useState([]); // Estado para almacenar los usuarios
  const [loading, setLoading] = useState(true); // Estado de carga
  const [error, setError] = useState(null); // Estado de error

  // Función para obtener usuarios desde la API
  const fetchUsuarios = async () => {
    try {
      const response = await axios.get(`${apiURL}/api/Users`); // Cambia la URL por la de tu API
      if (response.data && response.data.data) {
        // Mapeamos solo el array `data` de la respuesta
        const mappedUsuarios = response.data.data.map(item => ({
          idtUsuarios: item.idtUsuarios,
          nombre: item.nombre,
        }));
        setUsuarios(mappedUsuarios); // Asigna los usuarios obtenidos al estado
        setLoading(false); // Desactiva el estado de carga
      } else {
        throw new Error("Invalid API response");
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      setError("Error fetching users"); // Maneja el error
      setLoading(false); // Desactiva el estado de carga
    }
  };

  useEffect(() => {
    fetchUsuarios(); // Llama a la función para obtener los usuarios al montar el componente
  }, []);

  const openModal = (usuario) => {
    setSelectedUsuario(usuario); // Cambiado a usuario
    setModalVisible(true);
  };

  const closeModal = () => {
    setSelectedUsuario(null);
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
      {usuarios.map((usuario, index) => (
        <View key={index} style={styles.card}>
          <View style={styles.infoContainer}>
            <Text style={styles.text}>{texts.userNameLabel} Usuario: {usuario.idtUsuarios}</Text>
            <Text style={styles.text}>{texts.userNameLabel} Nombre: {usuario.nombre}</Text>
          </View>
        </View>
      ))}

      {/* Modal para mostrar detalles del usuario */}
      {selectedUsuario && (
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={closeModal}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <Text style={styles.modalTitle}>{texts.detailsTitle}</Text>
              <Text style={styles.modalText}>{texts.userIdLabel}ID: {selectedUsuario.idUsuario}</Text>
              <Text style={styles.modalText}>{texts.userNameLabel}Nombre: {selectedUsuario.nombre}</Text>
              <Text style={styles.modalText}>{texts.userEmailLabel}Email: {selectedUsuario.email}</Text>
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
//ESTO VA EN LA LINEA 71, ES EL BOTON DE DETAILS DE LOS USERS
//<TouchableOpacity style={styles.button} onPress={() => openModal(usuario)}>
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