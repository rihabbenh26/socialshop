import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Icon from 'react-native-vector-icons/Ionicons';

import { CartProvider } from './src/context/CartContext';
import HomeScreen from './src/screens/HomeScreen';
import CartScreen from './src/screens/CartScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import PaymentScreen from './src/screens/PaymentScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'SocialShop' }} />
            <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'Détail produit' }} />
        </Stack.Navigator>
    );
}

function CartStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Cart" component={CartScreen} options={{ title: 'Mon panier' }} />
            <Stack.Screen name="Payment" component={PaymentScreen} options={{ title: 'Paiement' }} />
        </Stack.Navigator>
    );
}

function ProfileStack() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Mon profil' }} />
        </Stack.Navigator>
    );
}

function MainTabs() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                tabBarIcon: ({ color, size }) => {
                    let iconName;
                    if (route.name === 'Accueil') iconName = 'home-outline';
                    else if (route.name === 'Panier') iconName = 'cart-outline';
                    else if (route.name === 'Profil') iconName = 'person-outline';
                    return <Icon name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: '#4CAF50',
                tabBarInactiveTintColor: '#888',
                headerShown: false,
            })}
        >
            <Tab.Screen name="Accueil" component={HomeStack} />
            <Tab.Screen name="Panier" component={CartStack} />
            <Tab.Screen name="Profil" component={ProfileStack} />
        </Tab.Navigator>
    );
}

export default function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkLoginStatus();
    }, []);

    const checkLoginStatus = async () => {
        try {
            const token = await AsyncStorage.getItem('token');
            setIsLoggedIn(!!token);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = () => setIsLoggedIn(true);
    const handleRegister = () => setIsLoggedIn(true);

    if (loading) return null;

    return (
        <CartProvider>   {/* ← ICI : le provider englobe toute la navigation */}
            <NavigationContainer>
                <Stack.Navigator screenOptions={{ headerShown: false }}>
                    {isLoggedIn ? (
                        <Stack.Screen name="Main" component={MainTabs} />
                    ) : (
                        <>
                            <Stack.Screen name="Login">
                                {(props) => <LoginScreen {...props} onLogin={handleLogin} />}
                            </Stack.Screen>
                            <Stack.Screen name="Register">
                                {(props) => <RegisterScreen {...props} onRegister={handleRegister} />}
                            </Stack.Screen>
                        </>
                    )}
                </Stack.Navigator>
            </NavigationContainer>
        </CartProvider>
    );
}