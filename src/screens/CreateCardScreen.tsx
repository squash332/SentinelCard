import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { shared, createCardStyles as s } from '../styles';
import { CreateCardProps } from '../types';
import { redeemCode } from '../services/api';

export default function CreateCardScreen({ onCardCreated }: CreateCardProps) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      Alert.alert('Required', 'Please enter the code from your email.');
      return;
    }

    setLoading(true);
    try {
      const result = await redeemCode(trimmed);
      onCardCreated(result.card_uid, '');
    } catch (e: any) {
      if (e.message === 'not_found') {
        Alert.alert('Invalid Code', 'This code was not found. Check your email and try again.');
      } else if (e.message === 'used_or_expired') {
        Alert.alert('Code Expired', 'This code has already been used or has expired. Contact your admin.');
      } else {
        Alert.alert('Error', 'Could not reach the server. Check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={shared.container}>
      <Text style={[shared.title, { marginBottom: 8 }]}>SentinelCard</Text>
      <Text style={s.subtitle}>Enter your one time code</Text>

      <TextInput
        style={s.input}
        placeholder="e.g. XK9-2M4"
        placeholderTextColor="#999"
        value={code}
        onChangeText={setCode}
        autoCapitalize="characters"
        autoCorrect={false}
      />

      <TouchableOpacity style={shared.button} onPress={handleSubmit} disabled={loading}>
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={shared.buttonText}>Activate Card</Text>
        }
      </TouchableOpacity>
    </View>
  );
}
