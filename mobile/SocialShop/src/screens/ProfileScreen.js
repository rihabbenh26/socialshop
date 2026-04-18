import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Alert,
    ScrollView
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';

export default function ProfileScreen({ navigation }) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        loadUser();
    }, []);

    const loadUser = async () => {
        try {
            const userData = await AsyncStorage.getItem('user');
            if (userData) {
                setUser(JSON.parse(userData));
            }
        } catch (error) {
            console.error(error);
        }
    };

    const handleLogout = () => {
        Alert.alert(
            'Déconnexion',
            'Voulez-vous vraiment vous déconnecter ?',
            [
                { text: 'Annuler', style: 'cancel' },
                {
                    text: 'Se déconnecter',
                    onPress: async () => {
                        await AsyncStorage.removeItem('token');
                        await AsyncStorage.removeItem('user');
                        navigation.replace('Login');
                    },
                    style: 'destructive'
                }
            ]
        );
    };

    const MenuItem = ({ icon, title, onPress, color = '#333' }) => (
        <TouchableOpacity style={styles.menuItem} onPress={onPress}>
            <View style={styles.menuLeft}>
                <Icon name={icon} size={24} color={color} />
                <Text style={[styles.menuText, { color }]}>{title}</Text>
            </View>
            <Icon name="chevron-forward-outline" size={20} color="#ccc" />
        </TouchableOpacity>
    );

    if (!user) {
        return (
            <View style={styles.centered}>
                <Icon name="person-circle-outline" size={80} color="#ccc" />
                <Text style={styles.emptyText}>Utilisateur non trouvé</Text>
                <TouchableOpacity 
                    style={styles.loginButton}
                    onPress={() => navigation.replace('Login')}
                >
                    <Text style={styles.loginButtonText}>Se connecter</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatarContainer}>
                    <Icon name="person-circle" size={80} color="#4CAF50" />
                </View>
                <Text style={styles.userName}>{user.nom}</Text>
                <Text style={styles.userEmail}>{user.email}</Text>
            </View>

            <View style={styles.menuSection}>
                <Text style={styles.sectionTitle}>Mon compte</Text>
                <MenuItem 
                    icon="person-outline" 
                    title="Informations personnelles" 
                    onPress={() => Alert.alert('Info', 'Fonctionnalité à venir')}
                />
                <MenuItem 
                    icon="location-outline" 
                    title="Adresses de livraison" 
                    onPress={() => Alert.alert('Info', 'Fonctionnalité à venir')}
                />
                <MenuItem 
                    icon="card-outline" 
                    title="Moyens de paiement" 
                    onPress={() => Alert.alert('Info', 'Fonctionnalité à venir')}
                />
            </View>

            <View style={styles.menuSection}>
                <Text style={styles.sectionTitle}>Commandes</Text>
                <MenuItem 
                    icon="archive-outline" 
                    title="Mes commandes" 
                    onPress={() => Alert.alert('Info', 'Fonctionnalité à venir')}
                />
            </View>

            <View style={styles.menuSection}>
                <Text style={styles.sectionTitle}>Support</Text>
                <MenuItem 
                    icon="help-circle-outline" 
                    title="Aide" 
                    onPress={() => Alert.alert('Info', 'Fonctionnalité à venir')}
                />
                <MenuItem 
                    icon="chatbubble-outline" 
                    title="Nous contacter" 
                    onPress={() => Alert.alert('Info', 'contact@socialshop.com')}
                />
            </View>

            <View style={styles.menuSection}>
                <MenuItem 
                    icon="log-out-outline" 
                    title="Se déconnecter" 
                    onPress={handleLogout}
                    color="#ff4444"
                />
            </View>

            <View style={styles.footer}>
                <Text style={styles.version}>SocialShop v1.0.0</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    emptyText: {
        fontSize: 18,
        color: '#666',
        marginTop: 20,
    },
    loginButton: {
        marginTop: 20,
        backgroundColor: '#4CAF50',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
    },
    loginButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    header: {
        backgroundColor: '#fff',
        alignItems: 'center',
        paddingVertical: 30,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    avatarContainer: {
        marginBottom: 15,
    },
    userName: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    userEmail: {
        fontSize: 14,
        color: '#666',
    },
    menuSection: {
        backgroundColor: '#fff',
        marginTop: 10,
        paddingVertical: 5,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#666',
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    menuText: {
        fontSize: 16,
    },
    footer: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    version: {
        fontSize: 12,
        color: '#999',
    },
});