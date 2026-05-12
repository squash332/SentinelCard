import { useState } from 'react';
import CreateCardScreen from './src/screens/CreateCardScreen';
import HomeScreen from './src/screens/HomeScreen';
import { Card } from './src/types';

export default function App() {
  const [card, setCard] = useState<Card | null>(null);

  if (!card) {
    return <CreateCardScreen onCardCreated={(uid, description) => setCard({ uid, description })} />;
  }

  return <HomeScreen card={card} />;
}
