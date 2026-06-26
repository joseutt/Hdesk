// screen/TicketsScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Modal, SafeAreaView } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../language/translations';

import { apiURL } from '../api/apiGlobal';

export default function TicketsScreen({ navigation }) {
    const { language } = useLanguage();
    const texts = translations[language].ticketsScreen;
    //const prueba = selectedTicket?.idtSolicitud;
    
    const [tickets, setTickets] = useState([]);
    const [estatus, setEstatus] = useState([]);
    //const [idDeLaSolicitud, setIdDeLaSolicitud] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [registrosvacios, setRegistrosVacios] = useState(null);
    const [apistatus, setApiStatus] = useState(null);

    useEffect(() => {
        const fetchTickets = async () => {
            try {
                const response = await fetch(`${apiURL}/api/Solicitud`); 
                const json = await response.json();
                const status = json.status;
                console.log(status)
                setApiStatus(status); // Actualizamos el estado de la API
                // Filtrar solo los tickets con estatus diferente de "A" (activo)
                const filteredTickets = json.data.filter(ticket => ticket.estatus == 'L');
                const registrosVacios = filteredTickets.length;
                    setRegistrosVacios(registrosVacios); // Actualizamos los registros vacíos
                setTickets(filteredTickets);
                //const prueba = json.data.map(prueba=> prueba.idtSolicitud)
                //setIdDeLaSolicitud(prueba);
                //console.log(idDeLaSolicitud);
            } catch (error) {
                console.error(error);
            }
        };
        fetchTickets();
    }, []);

    const fetchTickets2 = async () => {
        try {
            const response = await fetch(`${apiURL}/api/Solicitud`); 
            const json = await response.json();
            // Filtrar solo los tickets con estatus diferente de "A" (activo)
            const filteredTickets = json.data.filter(ticket => ticket.estatus == 'L');
            setTickets(filteredTickets);
            setRegistrosVacios(filteredTickets.length); // Actualiza el número de registros vacíos
        } catch (error) {
            console.error(error);
        }
    };
    
    const putEstatus = async () => {
        const prueba = selectedTicket?.idtSolicitud;
        console.log(prueba);
        try {
            const data = {
                estatus: "A"
            }
            const res = await fetch(`${apiURL}/api/Solicitud/${prueba}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });
    
            console.log(res);
            if (res?.status == 200) {
                console.log("Ticket actualizado");
                fetchTickets2();  // Actualiza los tickets después de la solicitud PUT
                setShowModal(false);
            }
        } catch (error) {
            console.error('Error al hacer la petición PUT:', error);
        }
    };
    

     

    const handlePickTicket = async () => {
        if (selectedTicket) {
            navigation.navigate('AsigTicket', { ticket: selectedTicket });
        }
        setShowModal(false);
    };

    const idDeLaSolicitud = async () => {
        const hola = selectedTicket?.idtSolicitud;
        console.log(hola);
    };

    const renderItem = ({ item }) => (
        <View style={styles.ticketContainer}>
            <View style={styles.ticketInfo}>
                <Text style={styles.ticketTitle}>{item.equipo || 'Sin equipo'}</Text>
                <Text style={styles.ticketSubtitle}>{new Date(item.fecha).toLocaleString()}</Text>
            </View>
            <View style={styles.ticketDetails}>
                <TouchableOpacity onPress={() => { setSelectedTicket(item); setShowModal(true); }}>
                    <Text style={styles.ticketDetailsText}>{texts.details}</Text>
                </TouchableOpacity>
                <Text style={styles.ticketStatus}>{item.estatus === 'A' ? 'Activo' : 'Por atender'}</Text>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.container}>
                {/* Verificamos los valores de registrosvacios y apistatus */}
                {registrosvacios === 0 ? (
                    <Text style={styles.noTicketsText}>{texts.apistatusnull}</Text> // Mensaje cuando no hay tickets
                ) : apistatus === 1 ? ( // Se verificó si apistatus es diferente de 200
                    <Text style={styles.apiErrorText}>{texts.apierror}</Text> // Mensaje cuando apistatus no es 200
                ) : (
                    <>
                        <Text style={styles.header}>{texts.headerTitle}</Text>
                        <FlatList
                            data={tickets}
                            renderItem={renderItem}
                            keyExtractor={item => item.idtSolicitud.toString()}
                            showsVerticalScrollIndicator={false}
                        />
                    </>
                )}
            </View>

            <Modal animationType="slide" transparent={true} visible={showModal} onRequestClose={() => setShowModal(false)}>
                <View style={styles.modalContainer}>
                    <View style={styles.modalInnerContainer}>
                        <View style={styles2.header}>
                            <Text style={styles2.title}>{selectedTicket?.equipo}</Text>
                        </View>
                        <Text style={styles2.subtitle}>{texts.ticketTitle} # {selectedTicket?.idtSolicitud}</Text>
                        <View style={styles2.info}>
                            <Text style={styles2.infoLabel}>{texts.employeeLabel}</Text>
                            <Text style={styles2.infoValue}>{selectedTicket?.nombre || 'Sin nombre'}</Text>
                            <Text style={styles2.infoLabel}>{texts.dateLabel}</Text>
                            <Text style={styles2.infoValue}>{new Date(selectedTicket?.fecha).toLocaleString()}</Text>
                        </View>

                        <View style={styles2.buttons}>
                            <TouchableOpacity style={[styles2.button, styles2.cancelButton]} onPress={() => setShowModal(false)}>
                                <Text style={styles2.buttonText}>{texts.cancel}</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles2.button, styles2.assignButton]}
                                onPress={putEstatus}
                            >
                                <Text style={styles2.buttonText}>{texts.assign}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
    },
    modalInnerContainer: {
        width: '80%',
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 10,
        alignItems: 'center',
    },
    container: {
        backgroundColor: '#fff',
        paddingTop: 25,
    },
    header: {
        fontSize: 18,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 10,
        color: '#333',
    },
    ticketContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 15,
        borderBottomWidth: 1,
        borderColor: '#ddd',
        backgroundColor: '#fff',
    },
    ticketInfo: {
        flex: 3,
    },
    ticketTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    ticketSubtitle: {
        fontSize: 14,
        color: '#777',
    },
    ticketDetails: {
        flex: 1,
        alignItems: 'flex-end',
        justifyContent: 'space-between',
    },
    ticketDetailsText: {
        color: '#7f7f7f',
        fontSize: 14,
    },
    ticketStatus: {
        fontSize: 14,
        color: '#383838',
    },
    // Styles for messages
    noTicketsText: {
        fontSize: 24, // Larger font size
        fontWeight: 'bold', // Bold text
        color: 'black', // Black text color
        textAlign: 'center', // Center the text
        marginTop: 1, // Space from top,
        marginBottom: 50,
    },
    apiErrorText: {
        fontSize: 24, // Larger font size
        fontWeight: 'bold', // Bold text
        color: 'black', // Black text color
        textAlign: 'center', // Center the text
        marginTop: 50, // Space from top
    },
});

const styles2 = StyleSheet.create({
    header: {
        alignItems: 'center',
        marginBottom: 10,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    subtitle: {
        fontSize: 16,
        color: '#777',
    },
    info: {
        marginVertical: 20,
        alignItems: 'flex-start',
        width: '100%',
    },
    infoLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#333',
    },
    infoValue: {
        fontSize: 14,
        color: '#555',
        marginBottom: 10,
    },
    buttons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    button: {
        flex: 1,
        padding: 10,
        marginHorizontal: 5,
        borderRadius: 5,
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: '#dc3545',
    },
    assignButton: {
        backgroundColor: '#28a745',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
