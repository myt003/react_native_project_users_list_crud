import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';

const UserForm = ({ onSubmit, editingUser }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    // Préremplir le formulaire quand on modifie un utilisateur existant
    useEffect(() => {
        if (editingUser) {
            setName(editingUser.name);
            setEmail(editingUser.email);
        }
    }, [editingUser]);

    const handleSubmit = () => {
        if (!name || !email) return;

        onSubmit({ id: editingUser?.id, name, email });
        setName('');
        setEmail('');
    };

    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Nom"
                value={name}
                onChangeText={setName}
                style={styles.input}
            />
            <TextInput
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                style={styles.input}
            />
            <Button
                title={editingUser ? 'Mettre à jour' : 'Ajouter'}
                onPress={handleSubmit}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 15
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 8,
        marginVertical: 5,
        borderRadius: 5
    },
});

export default UserForm;