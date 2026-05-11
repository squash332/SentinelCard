import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

function generateUID(): string {
    return Array.from({ length: 4 }, () =>
        Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase()
    ).join(':');
}

type Props = {
    onCardCreated: (uid: string, description: string) => void;
};

export default function CreateCardScreen({ onCardCreated }: Props) {
    const [uid] = useState(generateUID());
    const [description, setDescription] = useState('');

    const handleSubmit = () => {
        if (!description.trim()) {
            Alert.alert('Required', 'Please enter a description for this card.');
            return;
        }
        onCardCreated(uid, description.trim());
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>SentinelCard</Text>
            <Text style={styles.subtitle}>Register your phone as an access card</Text>

            <View style={styles.uidBox}>
                <Text style={styles.uidLabel}>Your UID</Text>
                <Text style={styles.uid}>{uid}</Text>
            </View>

            <TextInput
                style={styles.input}
                placeholder="Description (e.g. Filip's phone)"
                placeholderTextColor="#999"
                value={description}
                onChangeText={setDescription}
                maxLength={64}
            />

            <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                <Text style={styles.buttonText}>Get Card</Text>
            </TouchableOpacity>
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
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 14,
        color: '#666',
        marginBottom: 48,
        textAlign: 'center',
    },
    uidBox: {
        backgroundColor: '#f4f4f4',
        borderRadius: 12,
        padding: 20,
        alignItems: 'center',
        width: '100%',
        marginBottom: 24,
    },
    uidLabel: {
        fontSize: 12,
        color: '#999',
        marginBottom: 6,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    uid: {
        fontSize: 22,
        fontWeight: '600',
        letterSpacing: 2,
        fontFamily: 'monospace',
    },
    input: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 10,
        padding: 14,
        fontSize: 16,
        marginBottom: 24,
        color: '#000',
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
});
