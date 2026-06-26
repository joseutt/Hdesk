// screens/TechnicianDetails.js

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../language/translations';

const TechnicianDetails = ({ route, navigation }) => {
    const { language } = useLanguage();
    const texts = translations[language].technicianDetailsScreen;
    const { tecnico } = route.params;

    const handleBackPress = () => {
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>{texts.detailsTitle.replace('{name}', tecnico.nombre)}</Text>
            
            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.ticketsHeader}>{texts.ticketsNotStarted}</Text>
                <View style={styles.card}>
                    <Text style={styles.cardText}>{texts.ticketNumber} 505</Text>
                    <Text style={styles.cardText}>{texts.details} Mucho texto</Text>
                    <Text style={styles.cardText}>{texts.status} finalizado</Text>
                </View>

                <Text style={styles.ticketsHeader}>{texts.ticketsInProgress}</Text>
                <View style={styles.card}>
                    <Text style={styles.cardText}>{texts.ticketNumber} 505</Text>
                    <Text style={styles.cardText}>{texts.details} Mucho texto</Text>
                    <Text style={styles.cardText}>{texts.status} finalizado</Text>
                </View>

                <Text style={styles.ticketsHeader}>{texts.ticketsCompleted}</Text>
                <View style={styles.card}>
                    <Text style={styles.cardText}>{texts.ticketNumber} 505</Text>
                    <Text style={styles.cardText}>{texts.details} Mucho texto</Text>
                    <Text style={styles.cardText}>{texts.status} finalizado</Text>
                </View>
                <View style={styles.card}>
                    <Text style={styles.cardText}>{texts.ticketNumber}: 505</Text>
                    <Text style={styles.cardText}>{texts.details}: Mucho texto</Text>
                    <Text style={styles.cardText}>{texts.status} finalizado</Text>
                </View>
            </ScrollView>
            
            <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
                <Text style={styles.backButtonText}>{texts.backButton}</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF', 
        padding: 16,
    },
    header: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: 60,
        marginBottom: 30,
        paddingVertical: 10, 
        borderWidth: 1,
        borderColor: '#e1e1e1',
        borderRadius: 10,
    },
    ticketsHeader: {
        fontSize: 24,
        marginBottom: 16,
        textAlign: 'center',
    },
    content: {
        paddingBottom: 20,
        justifyContent: 'flex-start',
    },
    card: {
        width: 350, 
        height: 150, 
        backgroundColor: '#D3D3D3', 
        padding: 16,
        borderRadius: 10,
        marginBottom: 20,
        alignSelf: 'center', 
    },
    cardText: {
        fontSize: 16,
        marginBottom: 10,
    },
    backButton: {
        padding: 12,
        backgroundColor: '#A9A9A9', 
        borderRadius: 8,
        alignSelf: 'center',
        marginTop: 20,
    },
    backButtonText: {
        color: '#FFFFFF', 
        fontSize: 18,
        textAlign: 'center',
    },
});

export default TechnicianDetails;
