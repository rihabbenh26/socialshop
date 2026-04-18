import React, { useState } from 'react';
import { View, Text, Button, Alert } from 'react-native';
// import { useStripe } from '@stripe/stripe-react-native';  // ← Commenté car Stripe désinstallé
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = 'http://192.168.1.14:5000/api';

export default function PaymentScreen({ route }) {
    // const { initPaymentSheet, presentPaymentSheet } = useStripe();  ← Commenté
    const [loading, setLoading] = useState(false);

    const handlePayment = async () => {
        Alert.alert('Info', 'Fonctionnalité de paiement désactivée temporairement. Stripe sera réinstallé plus tard.');
        return;

        /* Code Stripe temporairement désactivé
        setLoading(true);
        try {
            const token = await AsyncStorage.getItem('token');
            const response = await axios.post(`${API_URL}/orders/create-payment-intent`, {}, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const { clientSecret } = response.data;

            const { error: initError } = await initPaymentSheet({
                paymentIntentClientSecret: clientSecret,
                merchantDisplayName: 'SocialShop',
            });
            if (initError) {
                Alert.alert('Erreur', initError.message);
                return;
            }

            const { error: presentError } = await presentPaymentSheet();
            if (presentError) {
                Alert.alert('Erreur', presentError.message);
            } else {
                Alert.alert('Succès', 'Paiement effectué !');
            }
        } catch (err) {
            Alert.alert('Erreur', err.message);
        } finally {
            setLoading(false);
        }
        */
    };

    return (
        <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
            <Text style={{ fontSize: 18, marginBottom: 20 }}>Total à payer : {route.params?.total} €</Text>
            <Button title="Payer" onPress={handlePayment} disabled={loading} />
        </View>
    );
}