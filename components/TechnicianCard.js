// components/TechnicianCard.js

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function TechnicianCard({ name, id, assigned, completed, nameLabel, idLabel, assignedLabel, completedLabel, onPress }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTextTitle}>{nameLabel}</Text>
      <Text style={styles.cardText} numberOfLines={1} ellipsizeMode="tail">{name}</Text>

      <Text style={styles.cardTextTitle}>{idLabel}</Text>
      <Text style={styles.cardText} numberOfLines={1} ellipsizeMode="tail">{id}</Text>

      <Text style={styles.cardTextTitle}>{assignedLabel}</Text>
      <Text style={styles.cardText} numberOfLines={1} ellipsizeMode="tail">{assigned}</Text>

      <Text style={styles.cardTextTitle}>{completedLabel}</Text>
      <Text style={styles.cardText} numberOfLines={1} ellipsizeMode="tail">{completed}</Text>

      {onPress && (
        <TouchableOpacity style={styles.button} onPress={onPress}>
          <Text style={styles.buttonText}>Details</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 350, // Wide width
    height: 150, // Shorter height
    backgroundColor: '#f3ff00', // Bright yellow background
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
    alignSelf: 'center', // Center horizontally
  },
  cardTextTitle: {
    color: '#202020',
    fontSize: 14, // Smaller font size
    fontWeight: 'bold',
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  cardText: {
    color: '#737373',
    fontSize: 12, // Smaller font size to fit within the card
    marginBottom: 8,
    flexShrink: 1, // Prevent overflow
    flexWrap: 'wrap', // Allow text wrapping
  },
  button: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#6b6b6b',
    borderRadius: 23,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
});
