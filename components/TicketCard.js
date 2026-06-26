//TicketCard
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function Ticket({

  title,
  ticketNumber,
  equipo,
  ip,
  date,
  description,
  status,
  mac,
  serialDD,
  municipality,
  onPress,

  //idsolicitudlabel,
  ticketNumberlabel,
  equipolabel,
  iplabel,
  datelabel,
  descriptionlabel,
  statuslabel,
  maclabel,
  serialDDlabel,
  municipalitylabel,
  finalizeButtonText,



}) {
  return (
    <View style={styles.ticket}>
      <Text style={styles.ticketTextTitulo}>{title}</Text>
      <Text style={styles.ticketText}>Ticket #{ticketNumber}</Text>

      <View style={styles.row}>
        <Text style={styles.ticketTextTitulo}>{equipolabel}:</Text>
        <Text style={styles.ticketText}>{equipo}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.ticketTextTitulo}>{iplabel}:</Text>
        <Text style={styles.ticketText}>{ip}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.ticketTextTitulo}>{datelabel}:</Text>
        <Text style={styles.ticketText}>{date}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.ticketTextTitulo}>{descriptionlabel}:</Text>
        <Text style={styles.ticketText}>{description}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.ticketTextTitulo}>{statuslabel}:</Text>
        <Text style={styles.ticketText}>{status}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.ticketTextTitulo}>{maclabel}:</Text>
        <Text style={styles.ticketText}>{mac}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.ticketTextTitulo}>{serialDDlabel}:</Text>
        <Text style={styles.ticketText}>{serialDD}</Text>
      </View>

      <View style={styles.row}>
        <Text style={styles.ticketTextTitulo}>{municipalitylabel}:</Text>
        <Text style={styles.ticketText}>{municipality}</Text>
      </View>

   

      <TouchableOpacity style={styles.button} onPress={onPress}>
        <Text style={styles.buttonText}>{finalizeButtonText}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  ticket: {
    width: 350,
    backgroundColor: '#f4f4f5',
    marginBottom: 20,
    padding: 10,
  },
  ticketTextTitulo: {
    color: '#202020',
    fontSize: 14,
    marginRight: 5,
  },
  ticketText: {
    color: '#737373',
    fontSize: 12,
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 2,
  },
  button: {
    marginTop: 10,
    padding: 8,
    backgroundColor: '#6b6b6b',
    borderRadius: 23,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
  },
});
