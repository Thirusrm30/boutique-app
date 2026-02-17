import React from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../../constants/theme';
import useProductStore from '../../store/productStore';
import useAdminStore from '../../store/adminStore';
import useAuthStore from '../../store/authStore';
import { useShallow } from 'zustand/shallow';

const { width } = Dimensions.get('window');

const AdminDashboard = ({ navigation }) => {
    const products = useProductStore(state => state.products);
    const users = useAdminStore(state => state.users);
    const logout = useAuthStore(state => state.logout);
    const userStats = { total: users.length, active: users.filter(u => !u.blocked).length, blocked: users.filter(u => u.blocked).length };

    const stats = [
        { label: 'Total Products', value: products.length, icon: 'cube', color: '#8B5CF6', bg: 'rgba(139,92,246,0.15)' },
        { label: 'Total Users', value: userStats.total, icon: 'people', color: '#3B82F6', bg: 'rgba(59,130,246,0.15)' },
        { label: 'Active Users', value: userStats.active, icon: 'person-outline', color: '#10B981', bg: 'rgba(16,185,129,0.15)' },
        { label: 'Low Stock', value: products.filter(p => p.stock <= 5).length, icon: 'warning', color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' },
    ];

    const menuItems = [
        { icon: 'add-circle', label: 'Add Product', desc: 'Add new product to catalog', screen: 'AddProduct', color: '#8B5CF6' },
        { icon: 'list', label: 'Manage Products', desc: 'Edit, delete, update stock', screen: 'ManageProducts', color: '#EC4899' },
        { icon: 'people', label: 'Manage Users', desc: 'View, block/unblock users', screen: 'ManageUsers', color: '#3B82F6' },
    ];

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <LinearGradient colors={['#1A1A2E', COLORS.background]} style={styles.headerGradient}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Admin Panel 🛠️</Text>
                        <Text style={styles.subtitle}>Manage your boutique</Text>
                    </View>
                    <TouchableOpacity style={styles.logoutBtn} onPress={() => {
                        logout();
                    }}>
                        <Ionicons name="log-out-outline" size={22} color={COLORS.error} />
                    </TouchableOpacity>
                </View>
            </LinearGradient>

            {/* Stats Grid */}
            <View style={styles.statsGrid}>
                {stats.map((stat, idx) => (
                    <View key={idx} style={styles.statCard}>
                        <View style={[styles.statIcon, { backgroundColor: stat.bg }]}>
                            <Ionicons name={stat.icon} size={24} color={stat.color} />
                        </View>
                        <Text style={styles.statValue}>{stat.value}</Text>
                        <Text style={styles.statLabel}>{stat.label}</Text>
                    </View>
                ))}
            </View>

            {/* Quick Actions */}
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            {menuItems.map((item, idx) => (
                <TouchableOpacity key={idx} style={styles.actionCard}
                    onPress={() => navigation.navigate(item.screen)} activeOpacity={0.8}>
                    <View style={[styles.actionIcon, { backgroundColor: item.color + '20' }]}>
                        <Ionicons name={item.icon} size={26} color={item.color} />
                    </View>
                    <View style={styles.actionInfo}>
                        <Text style={styles.actionLabel}>{item.label}</Text>
                        <Text style={styles.actionDesc}>{item.desc}</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
                </TouchableOpacity>
            ))}
            <View style={{ height: 40 }} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    headerGradient: { paddingBottom: SIZES.lg },
    header: { paddingTop: 50, paddingHorizontal: SIZES.lg, paddingBottom: SIZES.md, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    greeting: { fontSize: SIZES.fontXxl, color: COLORS.white, ...FONTS.bold },
    subtitle: { fontSize: SIZES.fontMd, color: COLORS.textSecondary, marginTop: 2 },
    logoutBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(239,68,68,0.1)', justifyContent: 'center', alignItems: 'center' },
    statsGrid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: SIZES.lg, marginTop: SIZES.md, justifyContent: 'space-between' },
    statCard: { width: (width - 52) / 2, backgroundColor: COLORS.surface, borderRadius: SIZES.radiusLg, padding: SIZES.lg, borderWidth: 1, borderColor: COLORS.border, ...SHADOWS.small },
    statIcon: { width: 48, height: 48, borderRadius: SIZES.radiusMd, justifyContent: 'center', alignItems: 'center', marginBottom: SIZES.sm },
    statValue: { fontSize: SIZES.fontXxl, color: COLORS.white, ...FONTS.bold },
    statLabel: { fontSize: SIZES.fontSm, color: COLORS.textMuted, marginTop: 2 },
    sectionTitle: { fontSize: SIZES.fontXl, color: COLORS.white, ...FONTS.bold, paddingHorizontal: SIZES.lg, marginTop: SIZES.xl, marginBottom: SIZES.md },
    actionCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: SIZES.radiusLg, padding: SIZES.lg, marginHorizontal: SIZES.lg, marginBottom: SIZES.md, borderWidth: 1, borderColor: COLORS.border },
    actionIcon: { width: 52, height: 52, borderRadius: SIZES.radiusMd, justifyContent: 'center', alignItems: 'center', marginRight: SIZES.md },
    actionInfo: { flex: 1 },
    actionLabel: { fontSize: SIZES.fontBase, color: COLORS.white, ...FONTS.semiBold },
    actionDesc: { fontSize: SIZES.fontSm, color: COLORS.textMuted, marginTop: 2 },
});

export default AdminDashboard;
