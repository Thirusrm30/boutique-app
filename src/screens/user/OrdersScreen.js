import React, { useEffect } from 'react';
import {
    View, Text, StyleSheet, FlatList, TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import { EmptyState } from '../../components/SharedComponents';
import useOrderStore from '../../store/orderStore';
import useAuthStore from '../../store/authStore';
import { useShallow } from 'zustand/shallow';

const OrdersScreen = ({ navigation }) => {
    const { orders, fetchOrders } = useOrderStore(useShallow(state => ({ orders: state.orders, fetchOrders: state.fetchOrders })));
    const user = useAuthStore(state => state.user);

    useEffect(() => {
        if (user?.uid) fetchOrders(user.uid);
    }, [user]);

    const getStatusIcon = (status) => {
        switch (status) {
            case 'processing': return 'time-outline';
            case 'shipped': return 'airplane-outline';
            case 'delivered': return 'checkmark-circle-outline';
            case 'cancelled': return 'close-circle-outline';
            default: return 'help-circle-outline';
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'processing': return COLORS.warning;
            case 'shipped': return COLORS.info;
            case 'delivered': return COLORS.success;
            case 'cancelled': return COLORS.error;
            default: return COLORS.textMuted;
        }
    };

    const renderOrder = ({ item }) => (
        <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
                <View>
                    <Text style={styles.orderId}>Order #{item.id.slice(-6).toUpperCase()}</Text>
                    <Text style={styles.orderDate}>{new Date(item.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</Text>
                </View>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) + '20' }]}>
                    <Ionicons name={getStatusIcon(item.status)} size={14} color={getStatusColor(item.status)} />
                    <Text style={[styles.statusText, { color: getStatusColor(item.status) }]}>
                        {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                    </Text>
                </View>
            </View>
            <View style={styles.orderItems}>
                {item.items.map((orderItem, idx) => (
                    <Text key={idx} style={styles.orderItemText} numberOfLines={1}>
                        {orderItem.quantity}x {orderItem.name}
                    </Text>
                ))}
            </View>
            <View style={styles.orderFooter}>
                <Text style={styles.totalLabel}>{item.items.length} item(s)</Text>
                <Text style={styles.totalAmount}>₹{item.total.toLocaleString()}</Text>
            </View>
        </View>
    );

    if (orders.length === 0) {
        return (
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>My Orders</Text>
                </View>
                <EmptyState icon="📋" title="No orders yet" subtitle="Your order history will appear here"
                    action={() => navigation.navigate('Home')} actionTitle="Start Shopping" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Orders</Text>
            </View>
            <FlatList data={orders} renderItem={renderOrder} keyExtractor={item => item.id}
                contentContainerStyle={styles.listContent} showsVerticalScrollIndicator={false} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: { paddingTop: 50, paddingHorizontal: SIZES.lg, paddingBottom: SIZES.md },
    headerTitle: { fontSize: SIZES.fontXxl, color: COLORS.white, ...FONTS.bold },
    listContent: { paddingHorizontal: SIZES.lg, paddingBottom: SIZES.xxxl },
    orderCard: { backgroundColor: COLORS.surface, borderRadius: SIZES.radiusLg, padding: SIZES.lg, marginBottom: SIZES.md, borderWidth: 1, borderColor: COLORS.border },
    orderHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: SIZES.md },
    orderId: { fontSize: SIZES.fontBase, color: COLORS.white, ...FONTS.bold },
    orderDate: { fontSize: SIZES.fontSm, color: COLORS.textMuted, marginTop: 2 },
    statusBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: SIZES.md, paddingVertical: 4, borderRadius: SIZES.radiusFull },
    statusText: { fontSize: SIZES.fontSm, ...FONTS.semiBold },
    orderItems: { marginBottom: SIZES.md, paddingBottom: SIZES.md, borderBottomWidth: 1, borderBottomColor: COLORS.border },
    orderItemText: { color: COLORS.textSecondary, fontSize: SIZES.fontMd, lineHeight: 22 },
    orderFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    totalLabel: { color: COLORS.textMuted, fontSize: SIZES.fontSm },
    totalAmount: { color: COLORS.primary, fontSize: SIZES.fontLg, ...FONTS.bold },
});

export default OrdersScreen;
