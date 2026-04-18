import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Alert,
    ActivityIndicator
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useCart } from '../context/CartContext';

export default function ProductDetailScreen({ route, navigation }) {
    const { product } = route.params;
    const { addToCart, loading } = useCart();
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = async () => {
        const success = await addToCart(product.id, quantity);
        if (success) {
            Alert.alert('Succès', `${product.name} ajouté au panier !`);
        } else {
            Alert.alert('Erreur', 'Impossible d\'ajouter au panier. Veuillez vous connecter.');
            navigation.navigate('Login');
        }
    };

    const increaseQuantity = () => {
        if (quantity < product.stock) {
            setQuantity(quantity + 1);
        }
    };

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    return (
        <ScrollView style={styles.container}>
            <Image source={{ uri: product.image_url }} style={styles.image} />
            
            <View style={styles.infoContainer}>
                <Text style={styles.name}>{product.name}</Text>
                <Text style={styles.price}>{product.price} €</Text>
                
                <View style={styles.stockContainer}>
                    <Text style={styles.stockLabel}>Stock disponible :</Text>
                    <Text style={[styles.stockValue, product.stock < 10 && styles.lowStock]}>
                        {product.stock} unités
                    </Text>
                </View>

                <Text style={styles.descriptionTitle}>Description</Text>
                <Text style={styles.description}>{product.description}</Text>

                <View style={styles.quantityContainer}>
                    <Text style={styles.quantityLabel}>Quantité :</Text>
                    <View style={styles.quantityControls}>
                        <TouchableOpacity onPress={decreaseQuantity} style={styles.quantityButton}>
                            <Icon name="remove-outline" size={24} color="#fff" />
                        </TouchableOpacity>
                        <Text style={styles.quantityValue}>{quantity}</Text>
                        <TouchableOpacity onPress={increaseQuantity} style={styles.quantityButton}>
                            <Icon name="add-outline" size={24} color="#fff" />
                        </TouchableOpacity>
                    </View>
                </View>

                <TouchableOpacity 
                    style={styles.addToCartButton} 
                    onPress={handleAddToCart}
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="#fff" />
                    ) : (
                        <>
                            <Icon name="cart-outline" size={24} color="#fff" />
                            <Text style={styles.addToCartText}>Ajouter au panier</Text>
                        </>
                    )}
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    image: {
        width: '100%',
        height: 300,
        resizeMode: 'cover',
    },
    infoContainer: {
        padding: 20,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    price: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#4CAF50',
        marginBottom: 15,
    },
    stockContainer: {
        flexDirection: 'row',
        marginBottom: 20,
        paddingBottom: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    stockLabel: {
        fontSize: 16,
        color: '#666',
    },
    stockValue: {
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
        color: '#333',
    },
    lowStock: {
        color: 'orange',
    },
    descriptionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    description: {
        fontSize: 16,
        color: '#666',
        lineHeight: 24,
        marginBottom: 20,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 30,
        paddingVertical: 15,
        borderTopWidth: 1,
        borderBottomWidth: 1,
        borderColor: '#eee',
    },
    quantityLabel: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    quantityControls: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    quantityButton: {
        backgroundColor: '#4CAF50',
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    quantityValue: {
        fontSize: 20,
        fontWeight: 'bold',
        marginHorizontal: 20,
        minWidth: 40,
        textAlign: 'center',
    },
    addToCartButton: {
        backgroundColor: '#4CAF50',
        borderRadius: 10,
        padding: 15,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
    },
    addToCartText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});