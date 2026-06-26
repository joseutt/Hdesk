//AcountScreen.js
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, TextInput, Button } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../language/translations';

import { useAuth } from '../components/AuthProvider';


export default function AccountScreen({ navigation }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [confirmModalVisible, setConfirmModalVisible] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const { logout, nombre , mpio } = useAuth(); // Usando useAuth para acceder a logout y nn (nickname)
  const { language, toggleLanguage } = useLanguage();
  const texts = translations[language].accountScreen; // Adjusted for accountScreen texts

  /*
  const handleLogOut = () => {
    // Clear authentication token or session here
    navigation.navigate('Login');
  };
  */
  const handleLogOut = async () => {
    try {
      await logout();
      navigation.navigate('Login');
    } catch (error) {
      Alert.alert('Error', error.message);
    }
  };

  const handleChangePassword = () => {
    setConfirmModalVisible(true);
  };

  const handleConfirmChangePassword = () => {
    setModalVisible(false);
    setConfirmModalVisible(false);
  };

  return (
    <View style={styles.container}>
        {/*
        <View style={styles.header}>
            <Text style={styles.headerText}>{texts.account}</Text>
        </View>
        */}

        <View style={styles.content}>
            <View style={styles.iconContainer}>
              <Icon name="account-circle" size={250} color="#d8d8d8" />
            </View>
              <TouchableOpacity  style={styles.editButton} onPress={toggleLanguage}>
                <Icon name="language" size={20} color="#0f0f0f"></Icon>
                <Text>{language}</Text>
              </TouchableOpacity>

            {/* <TouchableOpacity style={styles.editButton} onPress={() => setModalVisible(true)}>
            <Icon name="edit" size={20} color="#0f0f0f" />
            </TouchableOpacity> */}

            <Text style={styles.conteinerTextTitulo}>{texts.name}</Text>
            <Text style={styles.conteinerText}>{nombre}</Text>

            <Text style={styles.conteinerTextTitulo}>{texts.workStation}</Text>
            <Text style={styles.conteinerText}>Técnico de Soporte</Text>
            
            <Text style={styles.conteinerTextTitulo}>MPIO</Text>
            <Text style={styles.conteinerText}>{mpio}</Text>

            {/* <Text style={styles.conteinerTextTitulo}>{texts.hireDate}</Text>
            <Text style={styles.conteinerText}>20/08/2023</Text> */}
        </View>
       
        <TouchableOpacity onPress={handleLogOut} style={styles.button}>
            <Text>{texts.logOut}</Text>
        </TouchableOpacity>
        
        {/* <Button title={"Log out"} onPress={handleLogOut} /> */}

      {/* Password Change Modal */}
        {/* <Modal animationType="slide" transparent={true} visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
            <View style={styles.modalContainer}>
            <View style={styles.modalContent}>
                <Text style={styles.modalTitle}>{translations[language].perfilScreen.changePassword}</Text>

                <TextInput
                style={styles.input}
                placeholder={translations[language].perfilScreen.currentPassword}
                secureTextEntry={true}
                value={currentPassword}
                onChangeText={setCurrentPassword}
                />
                <TextInput
                style={styles.input}
                placeholder={translations[language].perfilScreen.newPassword}
                secureTextEntry={true}
                value={newPassword}
                onChangeText={setNewPassword}
                />
                <View style={styles.modalButtonContainer}>
                <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                    <Text style={styles.buttonText}>{translations[language].perfilScreen.cancel}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.changeButton} onPress={handleChangePassword}>
                    <Text style={styles.buttonText}>{translations[language].perfilScreen.changePassword}</Text>
                </TouchableOpacity>
                </View>
            </View>
            </View>
        </Modal> */}

      {/* Confirmation Modal */}
        {/* <Modal animationType="slide" transparent={true} visible={confirmModalVisible} onRequestClose={() => setConfirmModalVisible(false)}>
            <View style={styles.modalContainer}>
            <View style={[styles.modalContent, { width: '85%' }]}>
                <Text style={styles.modalTitle}>{translations[language].perfilScreen.areYouSure}</Text>

                <View style={styles.modalButtonContainer}>
                <TouchableOpacity style={styles.cancelButton} onPress={() => setConfirmModalVisible(false)}>
                    <Text style={styles.buttonText}>{translations[language].perfilScreen.cancel}</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmChangePassword}>
                    <Text style={styles.buttonText}>{translations[language].perfilScreen.confirm}</Text>
                </TouchableOpacity>
                </View>
            </View>
            </View>
        </Modal> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  button: {
    marginTop: 10,
    padding: 8,
    backgroundColor: '#6b6b6b',
    borderRadius: 23,
    alignItems: 'center',
    marginBottom: 80,
    marginHorizontal: 100, 
  },
  header: {
    width: '100%',
    height: 100,
    backgroundColor: '#fafafa',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 30,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  content: {
    flex: 1,
  },

  iconContainer: {
    alignItems: 'center',
    marginBottom: 20,
    top: 20
  },

  conteinerTextTitulo: {
    top: 20,
    left: 30,
    color: '#202020',
    fontSize: 20,
  },
  conteinerText: {
    top: 20,
    left: 30,
    color: '#737373',
    fontSize: 16,
    marginBottom: 20,
    marginRight: 10,
  },

  editButton: {
    position: 'absolute',
    top: 20,
    right: 20,
    padding: 10,
    backgroundColor: '#f4f4f5',
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },

  footer: {
    height: 80,
    backgroundColor: '#f2e7f5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 20,
  },

  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '90%',
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 10,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 20,
    marginBottom: 20,
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 25,
    marginBottom: 20,
  },
  changeButton: {
    backgroundColor: '#6b6b6b',
    padding: 10,
    borderRadius: 25,
    marginLeft: 10,
  },
  cancelButton: {
    backgroundColor: '#6b6b6b',
    padding: 10,
    borderRadius: 25,
    marginRight: 10,
  },
  confirmButton: {
    backgroundColor: '#6b6b6b',
    padding: 10,
    borderRadius: 25,
    marginLeft: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
});
