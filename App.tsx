import { useState, useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CreateCardScreen from './src/screens/CreateCardScreen';
import HomeScreen from './src/screens/HomeScreen';
import { Card } from './src/types';
import { saveUidForEmulation } from './src/services/nfc';
import { verifyCard } from './src/services/api';

const CARD_KEY = 'saved_card';

export default function App() {
  const [card, setCard] = useState<Card | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(CARD_KEY).then(async (raw: string | null) => {
      if (raw) {
        const saved: Card = JSON.parse(raw);
        const valid = await verifyCard(saved.uid);
        if (valid) {
          saveUidForEmulation(saved.uid);
          setCard(saved);
        } else {
          AsyncStorage.removeItem(CARD_KEY);
        }
      }
    }).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }

  if (!card) {
    return <CreateCardScreen onCardCreated={(uid, description) => {
      const newCard = { uid, description };
      AsyncStorage.setItem(CARD_KEY, JSON.stringify(newCard));
      saveUidForEmulation(uid);
      setCard(newCard);
    }} />;
  }

  return <HomeScreen card={card} />;
}
