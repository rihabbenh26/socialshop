import React, { createContext, useState, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_URL = 'http://192.168.1.14:5000/api';
const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(false);

    const fetchCart = async (token) => {
        try {
            setLoading(true);
            const res = await axios.get(`${API_URL}/cart`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCartItems(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const addToCart = async (productId, quantity = 1) => {
        const token = await AsyncStorage.getItem('token');
        try {
            await axios.post(`${API_URL}/cart`, { productId, quantity }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchCart(token);
        } catch (err) {
            console.error(err);
        }
    };

    const removeFromCart = async (productId) => {
        const token = await AsyncStorage.getItem('token');
        try {
            await axios.delete(`${API_URL}/cart/${productId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            fetchCart(token);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <CartContext.Provider value={{ cartItems, loading, addToCart, removeFromCart, fetchCart }}>
            {children}
        </CartContext.Provider>
    );
};