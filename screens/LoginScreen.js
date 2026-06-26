import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, Text, TextInput, Button, StyleSheet, TouchableOpacity } from 'react-native';
import { useAuth } from '../components/AuthProvider'; 

const LoginScreen = ({ navigation }) => {
  const [mail, setMail] = useState('');
  const [password, setPassword] = useState('');
  const { login, isAuthenticated } = useAuth();

  useEffect(() => {
    // Check if the user is already authenticated
    if (isAuthenticated) {
      const redirectToMainScreen = async () => {
        const level = await AsyncStorage.getItem('nivel');
        if (level == '1') {
          navigation.navigate('MainTec');
        } else if (level == '2') {
          navigation.navigate('MainAdmin');
        }
      };
      redirectToMainScreen();
    }
  }, [isAuthenticated, navigation]);

  const handleLogin = async () => {
    try {
      await login(mail, password);
      const level = await AsyncStorage.getItem('nivel');
      if (level == '1') {
        navigation.navigate('MainTec');
      } else if (level == '2') {
        navigation.navigate('MainAdmin');
      }
    } catch (error) {
      alert('Error', error.message);
      console.log('Invalid login credentials');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>HelpDesk</Text>
      </View>
      <View style={styles.body}>
        <TextInput
          style={styles.input}
          placeholder="Tu Usuario"
          placeholderTextColor="#8e9aa7"
          value={mail}
          onChangeText={setMail}
        />
        <TextInput
          style={styles.input}
          placeholder="Tu Contraseña"
          placeholderTextColor="#8e9aa7"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={handleLogin} style={styles.loginButton}>
          <Text style={styles.loginButtonText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  header: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  body: {
    flex: 2,
    backgroundColor: '#0f172a',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    alignItems: 'center',
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginVertical: 10,
    color: '#333',
  },
  loginButton: {
    width: '100%',
    height: 50,
    marginTop: 50,
    backgroundColor: '#1d4ed8',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default LoginScreen;

