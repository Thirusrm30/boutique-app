import React from 'react';
import {
    View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import { GradientButton, EmptyState } from '../../components/SharedComponents';
import useCartStore from '../../store/cartStore';
import useOrderStore from '../../store/orderStore';
import useAuthStore from '../../store/authStore';
import { useShallow } from 'zustand/shallow';

const CartScreen = ({ navigation }) => {
    const { items, updateQuantity, removeFromCart, clearCart } = useCartStore(useShallow(state => ({ items: state.items, updateQuantity: state.updateQuantity, removeFromCart: state.removeFromCart, clearCart: state.clearCart })));
    const placeOrder = useOrderStore(state => state.placeOrder);
    const { user, userProfile } = useAuthStore(useShallow(state => ({ user: state.user, userProfile: state.userProfile })));
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handleCheckout = async () => {
        if (items.length === 0) return;
        Alert.alert('Confirm Order', `Total: ₹${total.toLocaleString()}\n\nPlace this order?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Place Order', onPress: async () => {
                    const orderData = {
                        userId: user?.uid,
                        items: items.map(i => ({
                            productId: i.productId, name: i.name, price: i.price,
                            quantity: i.quantity, image: i.image,
                        })),
                        total, address: userProfile?.address || 'Not provided',
                        paymentMethod: 'COD',
                    };
                    const result = await placeOrder(orderData);
                    if (result.success) {
                        clearCart();
                        Alert.alert('Order Placed! 🎉', 'Your order has been placed successfully.', [
                            { text: 'OK', onPress: () => navigation.navigate('Orders') },
                        ]);
                    }
                },
            },
        ]);
    };

    const renderCartItem = ({ item }) => (
        <View style={styles.cartItem}>
            <Image source={{ uri: item.image }} style={styles.itemImage} />
            <View style={styles.itemInfo}>
                <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                {item.selectedSize && <Text style={styles.itemVariant}>Size: {item.selectedSize}</Text>}
                {item.selectedColor && <Text style={styles.itemVariant}>Color: {item.selectedColor}</Text>}
                <Text style={styles.itemPrice}>₹{item.price.toLocaleString()}</Text>
                <View style={styles.quantityRow}>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                        <Ionicons name="remove" size={16} color={COLORS.text} />
                    </TouchableOpacity>
                    <Text style={styles.qtyText}>{item.quantity}</Text>
                    <TouchableOpacity style={styles.qtyBtn} onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                        <Ionicons name="add" size={16} color={COLORS.text} />
                    </TouchableOpacity>
                </View>
            </View>
            <View style={styles.itemRight}>
                <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                    <Ionicons name="trash-outline" size={20} color={COLORS.error} />
                </TouchableOpacity>
                <Text style={styles.itemTotal}>₹{(item.price * item.quantity).toLocaleString()}</Text>
            </View>
        </View>
    );

    if (items.length === 0) {
        return (
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>My Cart</Text>
                </View>
                <EmptyState icon="🛒" title="Your cart is empty" subtitle="Add some beautiful items to get started!"
                    action={() => navigation.navigate('Home')} actionTitle="Start Shopping" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Cart</Text>
                <TouchableOpacity onPress={() => Alert.alert('Clear Cart', 'Remove all items?', [
                    { text: 'Cancel' }, { text: 'Clear', onPress: clearCart, style: 'destructive' },
                ])}>
                    <Text style={styles.clearText}>Clear All</Text>
                </TouchableOpacity>
            </View>

            <FlatList data={items} renderItem={renderCartItem} keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false} />

            {/* Summary */}
            <View style={styles.summary}>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Subtotal</Text>
                    <Text style={styles.summaryValue}>₹{total.toLocaleString()}</Text>
                </View>
                <View style={styles.summaryRow}>
                    <Text style={styles.summaryLabel}>Shipping</Text>
                    <Text style={[styles.summaryValue, { color: COLORS.success }]}>FREE</Text>
                </View>
                <View style={[styles.summaryRow, styles.totalRow]}>
                    <Text style={styles.totalLabel}>Total</Text>
                    <Text style={styles.totalValue}>₹{total.toLocaleString()}</Text>
                </View>
                <GradientButton title="Proceed to Checkout" onPress={handleCheckout}
                    icon={<Ionicons name="card-outline" size={20} color={COLORS.white} />} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: { paddingTop: 50, paddingHorizontal: SIZES.lg, paddingBottom: SIZES.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    headerTitle: { fontSize: SIZES.fontXxl, color: COLORS.white, ...FONTS.bold },
    clearText: { color: COLORS.error, fontSize: SIZES.fontMd, ...FONTS.medium },
    listContent: { paddingHorizontal: SIZES.lg, paddingBottom: SIZES.lg },
    cartItem: { flexDirection: 'row', backgroundColor: COLORS.surface, borderRadius: SIZES.radiusLg, padding: SIZES.md, marginBottom: SIZES.md, borderWidth: 1, borderColor: COLORS.border },
    itemImage: { width: 80, height: 80, borderRadius: SIZES.radiusMd },
    itemInfo: { flex: 1, marginLeft: SIZES.md, justifyContent: 'center' },
    itemName: { fontSize: SIZES.fontMd, color: COLORS.white, ...FONTS.semiBold },
    itemVariant: { fontSize: SIZES.fontSm, color: COLORS.textMuted, marginTop: 2 },
    itemPrice: { fontSize: SIZES.fontMd, color: COLORS.primary, ...FONTS.bold, marginTop: 4 },
    quantityRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
    qtyBtnSpacing: { marginHorizontal: SIZES.xs },
    qtyBtn: { width: 28, height: 28, borderRadius: 14, backgroundColor: COLORS.surfaceLight, justifyContent: 'center', alignItems: 'center' },
    qtyText: { fontSize: SIZES.fontMd, color: COLORS.white, ...FONTS.bold, minWidth: 20, textAlign: 'center' },
    itemRight: { justifyContent: 'space-between', alignItems: 'flex-end' },
    itemTotal: { fontSize: SIZES.fontMd, color: COLORS.white, ...FONTS.bold },
    summary: { backgroundColor: COLORS.surface, borderTopWidth: 1, borderTopColor: COLORS.border, padding: SIZES.lg, paddingBottom: SIZES.xxl },
    summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: SIZES.sm },
    summaryLabel: { color: COLORS.textSecondary, fontSize: SIZES.fontMd },
    summaryValue: { color: COLORS.white, fontSize: SIZES.fontMd, ...FONTS.semiBold },
    totalRow: { borderTopWidth: 1, borderTopColor: COLORS.border, paddingTop: SIZES.md, marginTop: SIZES.sm, marginBottom: SIZES.lg },
    totalLabel: { color: COLORS.white, fontSize: SIZES.fontLg, ...FONTS.bold },
    totalValue: { color: COLORS.primary, fontSize: SIZES.fontXl, ...FONTS.bold },
});

export default CartScreen;
