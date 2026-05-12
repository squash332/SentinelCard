import { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ActivityIndicator } from 'react-native';
import { shared, homeStyles as s } from '../styles';
import { HomeProps } from '../types';

export default function HomeScreen({ card }: HomeProps) {
  const [emulating, setEmulating] = useState(false);

  return (
    <View style={shared.container}>
      <Text style={[shared.title, { marginBottom: 32 }]}>Your Card</Text>

      <View style={s.card}>
        <Text style={shared.label}>Status</Text>
        <Text style={s.cardDescription}>Active</Text>
        {card.description ? (
          <>
            <View style={s.divider} />
            <Text style={shared.label}>Description</Text>
            <Text style={s.cardDescription}>{card.description}</Text>
          </>
        ) : null}
      </View>

      <TouchableOpacity style={shared.button} onPress={() => setEmulating(true)}>
        <Text style={shared.buttonText}>Emulate</Text>
      </TouchableOpacity>

      <Modal visible={emulating} transparent animationType="fade">
        <View style={s.modalOverlay}>
          <View style={s.modalBox}>
            <ActivityIndicator size="large" color="#000" style={s.spinner} />
            <Text style={s.modalTitle}>Emulating...</Text>
            <Text style={s.modalUid}>Hold your phone to the reader</Text>
            <TouchableOpacity style={s.stopButton} onPress={() => setEmulating(false)}>
              <Text style={s.stopButtonText}>Stop</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
