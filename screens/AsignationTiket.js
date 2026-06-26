import React, { useState, useEffect } from 'react'; 
import { View, TextInput, ScrollView, TouchableOpacity, Text, StyleSheet, ActivityIndicator, FlatList } from 'react-native';
import ModalSelector from 'react-native-modal-selector';
import { CheckBox } from 'react-native-elements';
import { useLanguage } from '../context/LanguageContext'; 
import { translations } from '../language/translations';
import { apiURL } from '../api/apiGlobal'; 

const AsignationTiket = ({ navigation, route }) => {
  const { language } = useLanguage(); 
  const texts = translations[language].asignationTiketScreen; 
  const [isLoading, setIsLoading] = useState(true);
  const [tickets, setTickets] = useState([]);
  const [selectedTicket, setSelectedTicket] = useState(route.params.ticket); 
  const [selectTipoServicio, setTipoServicio] = useState(texts.serviceType);
  const [selectEquipo, setEquipo] = useState(texts.equipment);
  const [selectPrioridad, setPrioridad] = useState(texts.priority);
  const [selectMunicipio, setMunicipio] = useState(texts.municipality);
  const [selectArea, setArea] = useState(texts.area);
  const [isChecked, setIsChecked] = useState(false);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await fetch(`${apiURL}/api/Solicitud`); 
        const json = await response.json();
        setTickets(json.data); 
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTickets();
  }, []);

  const TipoServicio = [
    { key: 1, label: 'Servicio 1' },
    { key: 2, label: 'Servicio 2' },
    { key: 3, label: 'Servicio 3' },
  ];

  const Prioridad = [
    { key: 1, label: 'Alta' },
    { key: 2, label: 'Media' },
    { key: 3, label: 'Baja' },
  ];

  const Municipio = [
    { key: 1, label: 'MX' },
    { key: 2, label: 'TJ' },
    { key: 3, label: 'EN' },
    { key: 4, label: 'TE' },
    { key: 5, label: 'RO' },
    { key: 6, label: 'SQ' },
    { key: 7, label: 'SF' },
    { key: 8, label: 'Todos' },
  ];

  const Area = [
    { key: 1, label: 'Gestion y Monitores' },
    { key: 2, label: 'Radios' },
    { key: 3, label: 'Informatica' },
    { key: 4, label: 'Red de Trasnporte' },
    { key: 5, label: 'Video Vigilancia' },
    { key: 6, label: 'Todos' },
  ];

  const TiketsScreen = () => {
    navigation.navigate('MainTec');
  };

  if (isLoading) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={TiketsScreen}>
        <Text style={styles.loginLink}>
          {texts.backButton}
        </Text>
      </TouchableOpacity>

      <View style={styles.radiusContainer}>
        <Text>{texts.requestNumber}: {selectedTicket?.idtSolicitud}</Text>
        <Text>{texts.status}: {selectedTicket?.estatus === 'A' ? 'Activo' : 'Inactivo'}</Text>
      </View>

      <Text style={styles.title}>{texts.reporterDetails}</Text>

      <View style={styles.inputGroup}>
        <View style={styles.radiusContainer}>
          <Text>{texts.date}: {new Date(selectedTicket?.fecha).toLocaleString()}</Text>
          <Text>{texts.equipment}: {selectedTicket?.equipo || 'Sin equipo'}</Text>
          <Text>{texts.municipality}: {selectedTicket?.mpio || 'Sin municipio'}</Text>
        
        </View>

        <Text>{texts.serviceType}</Text>
        <ModalSelector data={TipoServicio} initValue={selectTipoServicio} onChange={(option) => setTipoServicio(option.label)} style={styles.input}></ModalSelector>

        <Text>{texts.priority}</Text>
        <ModalSelector data={Prioridad} initValue={selectPrioridad} onChange={(option) => setPrioridad(option.label)} style={styles.input}></ModalSelector>
        
        
        
        <Text>{texts.area}</Text>
        <ModalSelector data={Area} initValue={selectArea} onChange={(option) => setArea(option.label)} style={styles.input}></ModalSelector>
        
        <Text>{texts.iso}
          <CheckBox
            checked={isChecked}
            onPress={() => setIsChecked(!isChecked)}
            style={styles.checkBox}
          />
        </Text>
        
        <Text>{texts.notes}</Text>
        <TextInput style={styles.input} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  checkBox: {
    flexGrow: 1,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'flex-start',
    padding: 40,
    backgroundColor: '#fff',
    paddingTop: 50,
  },
  title: {
    alignItems: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  inputGroup: {
    width: '100%',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#f9f9f9',
  },
  radiusContainer: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 4,
    padding: 10,
    marginBottom: 10,
  },
  loginLink: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#007AFF',
    textAlign: 'right',
  },
});

export default AsignationTiket;
