import React, { useEffect } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useCart } from '../context/CartContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function CartScreen({ navigation }) {
    const { cartItems, loading, fetchCart, removeFromCart, getCartTotal, getCartCount } = useCart();

    useEffect(() => {
        loadCart();
    }, []);

    const loadCart = async () => {
        const token = await AsyncStorage.getItem('token');
        if (token) {
            await fetchCart(token);
        }
    };

    const handleRemoveItem = (productId, productName) => {
        Alert.alert(
            'Retirer du panier',
            `Voulez-vous retirer ${productName} du panier ?`,
            [
                { text: 'Annuler', style: 'cancel' },
                { 
                    text: 'Retirer', 
                    onPress: async () => {
                        const token = await AsyncStorage.getItem('token');
                        await removeFromCart(productId, token);
                        await loadCart();
                    },
                    style: 'destructive'
                }
            ]
        );
    };

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            Alert.alert('Panier vide', 'Ajoutez des produits avant de passer commande');
            return;
        }
        navigation.navigate('Payment', { total: getCartTotal() });
    };

    const renderCartItem = ({ item }) => (
        <View style={styles.cartItem}>
            <Image source={{ uri: item.image_url }} style={styles.itemImage} />
            <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>{item.price} €</Text>
                <Text style={styles.itemQuantity}>Quantité: {item.quantity}</Text>
                <Text style={styles.itemTotal}>
                    Total: {(item.price * item.quantity).toFixed(2)} €
                </Text>
            </View>
            <TouchableOpacity 
                onPress={() => handleRemoveItem(item.product_id, item.name)}
                style={styles.removeButton}
            >
                <Icon name="trash-outline" size={24} color="#ff4444" />
            </TouchableOpacity>
        </View>
    );

    if (loading) {
        return (
            <View style={styles.centered}>
                <ActivityIndicator size="large" color="#4CAF50" />
            </View>
        );
    }

    if (cartItems.length === 0) {
        return (
            <View style={styles.emptyContainer}>
                <Icon name="cart-outline" size={80} color="#ccc" />
                <Text style={styles.emptyText}>Votre panier est vide</Text>
                <TouchableOpacity 
                    style={styles.shopButton}
                    onPress={() => navigation.navigate('Accueil')}
                >
                    <Text style={styles.shopButtonText}>Découvrir les produits</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={cartItems}
                keyExtractor={(item) => item.product_id.toString()}
                renderItem={renderCartItem}
                contentContainerStyle={styles.listContainer}
            />
            
            <View style={styles.footer}>
                <View style={styles.totalContainer}>
                    <Text style={styles.totalLabel}>Total :</Text>
                    <Text style={styles.totalPrice}>{getCartTotal().toFixed(2)} €</Text>
                </View>
                <Text style={styles.itemCount}>
                    ({getCartCount()} article{getCartCount() > 1 ? 's' : ''})
                </Text>
                <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
                    <Text style={styles.checkoutButtonText}>Procéder au paiement</Text>
                    <Icon name="arrow-forward-outline" size={20} color="#fff" />
                </TouchableOpacity>
            </View>
        </View>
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
    },
    emptyContainer: {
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
    shopButton: {
        marginTop: 20,
        backgroundColor: '#4CAF50',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
    },
    shopButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
    },
    listContainer: {
        padding: 10,
    },
    cartItem: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 10,
        marginBottom: 10,
        padding: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    itemImage: {
        width: 80,
        height: 80,
        borderRadius: 10,
    },
    itemInfo: {
        flex: 1,
        marginLeft: 10,
    },
    itemName: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    itemPrice: {
        fontSize: 14,
        color: '#4CAF50',
        marginTop: 4,
    },
    itemQuantity: {
        fontSize: 12,
        color: '#666',
        marginTop: 4,
    },
    itemTotal: {
        fontSize: 14,
        fontWeight: 'bold',
        marginTop: 4,
    },
    removeButton: {
        justifyContent: 'center',
        paddingHorizontal: 10,
    },
    footer: {
        backgroundColor: '#fff',
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    totalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    totalLabel: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    totalPrice: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#4CAF50',
    },
    itemCount: {
        fontSize: 14,
        color: '#666',
        marginTop: 5,
        marginBottom: 15,
    },
    checkoutButton: {
        backgroundColor: '#4CAF50',
        borderRadius: 10,
        padding: 15,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
    },
    checkoutButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});