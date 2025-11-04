import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput } from 'react-native';
import UserForm from './UserForm';
import UserItem from './UserItem';

const UserList = () => {
    const [users, setUsers] = useState([]);
    const [editingUser, setEditingUser] = useState(null);
    const [rech, setRech] = useState('');
    const [filteredUsers, setFilteredUsers] = useState([]);

    const addUser = (user) => {
        setUsers([...users, { ...user, id: Date.now().toString() }]);
    };
    useEffect(() => {
        const filtered = users.filter(user =>
            user.name.toLowerCase().includes(rech.toLowerCase())
        );
        setFilteredUsers(filtered);
    }, [rech, users]);
    const updateUser = (updatedUser) => {
        setUsers(users.map(u => (u.id === updatedUser.id ? updatedUser : u)));
        setEditingUser(null);
    };

    const deleteUser = (id) => {
        setUsers(users.filter(u => u.id !== id));
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Gestion des utilisateurs</Text>
            <TextInput style={{
                height: 40,
                borderColor: 'gray',
                borderWidth: 1,
                borderRadius: 8,
                paddingHorizontal: 10,
                margin: 10,
                backgroundColor: 'white',
                fontSize: 16,
            }} placeholder="Rechercher" value={rech} onChangeText={setRech} />
            <UserForm
                onSubmit={editingUser ? updateUser : addUser}
                editingUser={editingUser}
            />

            {filteredUsers.length > 0 ? (
                <FlatList
                    data={filteredUsers}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <UserItem
                            user={item}
                            onEdit={() => setEditingUser(item)}
                            onDelete={() => deleteUser(item.id)}
                        />
                    )}
                />
            ) : (
                <Text>Liste est vide </Text>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginVertical: 20,
    },
});

export default UserList;