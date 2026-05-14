import { View, Text } from 'react-native';
import { shared, homeStyles as s } from '../styles';
import { HomeProps } from '../types';

export default function HomeScreen({ card }: HomeProps) {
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

      <Text style={s.hint}>Hold your phone to the reader to scan</Text>
    </View>
  );
}
