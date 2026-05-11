import { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, ActivityIndicator } from 'react-native';

type Card = {
  uid: string;
  description: string;
};

type Props = {
  card: Card;
};

export default function HomeScreen({ card }: Props) {
  const [emulating, setEmulating] = useState(false);

  const startEmulation = () => setEmulating(true);
  const stopEmulation = () => setEmulating(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Card</Text>

      <View style={styles.card}>
        <Text style={styles.cardLabel}>UID</Text>
        <Text style={styles.cardUid}>{card.uid}</Text>
        <View style={styles.divider} />
        <Text style={styles.cardLabel}>Description</Text>
        <Text style={styles.cardDescription}>{card.description}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={startEmulation}>
        <Text style={styles.buttonText}>Emulate</Text>
      </TouchableOpacity>

      <Modal visible={emulating} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <ActivityIndicator size="large" color="#000" style={styles.spinner} />
            <Text style={styles.modalTitle}>Emulating...</Text>
            <Text style={styles.modalUid}>{card.uid}</Text>
            <TouchableOpacity style={styles.stopButton} onPress={stopEmulation}>
              <Text style={styles.stopButtonText}>Stop</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 32,
  },
  card: {
    backgroundColor: '#f4f4f4',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    marginBottom: 32,
  },
  cardLabel: {
    fontSize: 11,
    color: '#999',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 4,
  },
  cardUid: {
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 2,
    fontFamily: 'monospace',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginBottom: 16,
  },
  cardDescription: {
    fontSize: 16,
    color: '#333',
  },
  button: {
    backgroundColor: '#000',
    borderRadius: 10,
    paddingVertical: 16,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalBox: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    width: '80%',
  },
  spinner: {
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  modalUid: {
    fontSize: 14,
    color: '#999',
    letterSpacing: 2,
    fontFamily: 'monospace',
    marginBottom: 32,
  },
  stopButton: {
    borderWidth: 1,
    borderColor: '#000',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 40,
  },
  stopButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
