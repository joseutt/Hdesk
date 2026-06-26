import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Modal, Text, TouchableOpacity, Alert } from 'react-native';
import Ticket from '../components/TicketCard'; 
import axios from 'axios'; 
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../language/translations';
import { apiURL } from '../api/apiGlobal';

export default function TicketProceso({ navigation }) {
    const { language } = useLanguage();
    const texts = translations[language].ticketProcesoScreen;
    
    const [tickets, setTickets] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [registrosvacios, setRegistrosVacios] = useState(null);
    const [apistatus, setApiStatus] = useState(null);

    // Función para obtener tickets desde la API y filtrar por estado "A"
    const fetchTickets = async () => {
        try {
            const response = await axios.get(`${apiURL}/api/solicitud`, {
                headers: {
                    'ngrok-skip-browser-warning': 'true', // Agregar esta línea
                },
            });
            if (response.data) {
                const status = response.data.status;
                setApiStatus(status); // Actualizamos el estado de la API

                if (status === 0) {
                    // Filtrar por estatus "A" si la respuesta es válida
                    const filteredTickets = response.data.data.filter(item => item.estatus === 'A');
                    const registrosVacios = filteredTickets.length;
                    setRegistrosVacios(registrosVacios); // Actualizamos los registros vacíos

                    // Mapear los tickets filtrados
                    const mappedTickets = filteredTickets.map(item => ({
                        idsolicitud: item.idtSolicitud,
                        title: texts.ticketTitle,
                        equipo: item.equipo || 'No especificado',
                        ip: item.ip,
                        date: new Date(item.fecha).toLocaleString(),
                        description: item.nombre || texts.ticketDescription,
                        status: item.estatus,
                        mac: item.mac,
                        serialDD: item.serialDD,
                        municipality: item.mpio,
                    }));

                    setTickets(mappedTickets); // Actualizamos el estado de los tickets
                }
            }
        } catch (error) {
            console.error("Error fetching tickets:", error);
        }
    };

    // Obtener tickets al cargar el componente
    useEffect(() => {
        fetchTickets(); 
    }, []);

    // Manejar la selección del ticket
    const handleTicketPress = (ticket) => {
        setSelectedTicket(ticket);
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setSelectedTicket(null);
    };

    // Función para finalizar el ticket seleccionando idtSolicitud dinámico
    const finalizeTicket = async () => {
        try {
            if (!selectedTicket || !selectedTicket.idsolicitud) {
                Alert.alert("Error", "No se ha seleccionado un ticket válido.");
                return;
            }
    
            const idDinamico = selectedTicket.idsolicitud;
            const nuevoEstatus = { "estatus": "C" }; 
    
            // Enviar solicitud PUT al API para actualizar el estatus del ticket seleccionado
            const response = await axios.put(`${apiURL}/api/solicitud/${idDinamico}`, nuevoEstatus, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });
    
            if (response.status === 200) {
                Alert.alert("Éxito", `El ticket con ID ${idDinamico} ha sido finalizado correctamente.`);
                fetchTickets(); // Volver a obtener los tickets actualizados
            } else {
                Alert.alert("Error", "No se pudo finalizar el ticket.");
            }
    
            handleCloseModal(); // Cerrar el modal después de la acción
        } catch (error) {
            console.error("Error finalizando el ticket:", error);
            Alert.alert("Error", "Ocurrió un error al finalizar el ticket.");
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
         
                {registrosvacios === 0 ? (
                    <Text style={styles.noTicketsText}>{texts.apistatusnull}</Text> 
                ) : apistatus === 1 ? (
                    <Text style={styles.apiErrorText}>{texts.apierror}</Text> 
                ) : (
                    tickets.map(ticket => (
                        <Ticket
                            key={ticket.idsolicitud}
                            title={ticket.title}
                            ticketNumber={ticket.idsolicitud.toString()}
                            equipo={ticket.equipo}
                            ip={ticket.ip}
                            date={ticket.date}
                            description={ticket.description}
                            status={ticket.status}
                            mac={ticket.mac}
                            serialDD={ticket.serialDD}
                            municipality={ticket.municipality}
    
                            ticketNumberlabel={texts.idsolicitudlabel}
                            equipolabel={texts.equipolabel}
                            iplabel={texts.iplabel}
                            datelabel={texts.datelabel}
                            descriptionlabel={texts.descriptionlabel}
                            statuslabel={texts.statuslabel}
                            maclabel={texts.maclabel}
                            serialDDlabel={texts.serialDDlabel}
                            municipalitylabel={texts.municipalitylabel}
                            finalizeButtonText={texts.finalizeButtonText}
                            
    
                            onPress={() => handleTicketPress(ticket)} 
                        />
                    ))
                )}
                <TouchableOpacity onPress={fetchTickets} style={styles.iconContainer}>
                    <Icon name="refresh" size={30} color="#000" />
                </TouchableOpacity>
            </ScrollView>
    
            {/* Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={showModal}
                onRequestClose={handleCloseModal}
            >
                <View style={styles.modalContainer}>
                    <View style={styles.modalInnerContainer}>
                        <Text style={styles.modalTitle}>{texts.finalizeTicket}</Text>
                        <Text style={styles.modalText}>{texts.question}</Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity style={[styles.modalButton, styles.cancelButton]} onPress={handleCloseModal}>
                                <Text style={styles.buttonText}>{texts.Cancel}</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[styles.modalButton, styles.confirmButton]} onPress={finalizeTicket}>
                                <Text style={styles.buttonText}>{texts.Finalized}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    iconContainer: {
        marginBottom: 20,
    },
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    content: {
        alignItems: 'center',
        top: 20,
        paddingVertical: 15,
    },
    noTicketsText: {
        fontSize: 30,
        color: '#000',
        fontWeight: 'bold',
        marginTop: 350,
        textAlign: 'center',
    },
    apiErrorText: {
        fontSize: 30,
        color: '#000',
        fontWeight: 'bold',
        marginTop: 350,
        textAlign: 'center',
    },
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
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#000',
        marginBottom: 10,
    },
    modalText: {
        fontSize: 18,
        color: '#555',
        textAlign: 'center',
        marginBottom: 20,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    modalButton: {
        flex: 1,
        padding: 12,
        marginHorizontal: 5,
        borderRadius: 5,
        alignItems: 'center',
    },
    cancelButton: {
        backgroundColor: '#dc3545',
    },
    confirmButton: {
        backgroundColor: '#28a745',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
