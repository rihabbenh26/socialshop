import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import axios from 'axios';
import Icon from 'react-native-vector-icons/Ionicons';

const API_URL = 'http://192.168.1.14:5000/api'; // À adapter (ex: 10.0.2.2 pour émulateur Android)

export default function HomeScreen({ navigation }) {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await axios.get(`${API_URL}/products`);
            setProducts(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const renderProduct = ({ item }) => (
        <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('ProductDetail', { product: item })}>
            <Image source={{ uri: item.image_url }} style={styles.image} />
            <View style={styles.info}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>{item.price} €</Text>
                <View style={styles.actions}>
                    <Icon name="heart-outline" size={24} color="#888" />
                    <Icon name="chatbubble-outline" size={24} color="#888" />
                    <Icon name="share-outline" size={24} color="#888" />
                </View>
            </View>
        </TouchableOpacity>
    );

    return (
        <FlatList
            data={products}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderProduct}
            contentContainerStyle={styles.container}
        />
    );
}

const styles = StyleSheet.create({
    container: { padding: 10 },
    card: { marginBottom: 20, backgroundColor: '#fff', borderRadius: 10, overflow: 'hidden', elevation: 3 },
    image: { width: '100%', height: 200 },
    info: { padding: 10 },
    name: { fontSize: 16, fontWeight: 'bold' },
    price: { fontSize: 14, color: 'green', marginTop: 5 },
    actions: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 10 },
});