import React, { useEffect } from 'react';
import {
    View, Text, StyleSheet, FlatList, TouchableOpacity, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import useAdminStore from '../../store/adminStore';
import { useShallow } from 'zustand/shallow';

const ManageUsersScreen = ({ navigation }) => {
    const { users, fetchUsers, toggleBlockUser } = useAdminStore(useShallow(state => ({ users: state.users, fetchUsers: state.fetchUsers, toggleBlockUser: state.toggleBlockUser })));

    useEffect(() => { fetchUsers(); }, []);

    const handleToggleBlock = (user) => {
        Alert.alert(
            user.blocked ? 'Unblock User' : 'Block User',
            `${user.blocked ? 'Unblock' : 'Block'} ${user.displayName}?`,
            [
                { text: 'Cancel' },
                { text: 'Confirm', onPress: () => toggleBlockUser(user.id) },
            ]
        );
    };

    const renderUser = ({ item }) => (
        <View style={styles.userCard}>
            <LinearGradient
                colors={item.blocked ? ['#EF4444', '#DC2626'] : COLORS.gradientPrimary}
                style={styles.avatar}
            >
                <Text style={styles.avatarText}>{item.displayName[0].toUpperCase()}</Text>
            </LinearGradient>
            <View style={styles.userInfo}>
                <Text style={styles.userName}>{item.displayName}</Text>
                <Text style={styles.userEmail}>{item.email}</Text>
                <View style={styles.userMeta}>
                    <Text style={styles.metaText}>📱 {item.phone || 'N/A'}</Text>
                    <Text style={styles.metaText}>📦 {item.orders} orders</Text>
                </View>
            </View>
            <TouchableOpacity
                style={[styles.blockBtn, { backgroundColor: item.blocked ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)' }]}
                onPress={() => handleToggleBlock(item)}
            >
                <Ionicons name={item.blocked ? 'lock-open-outline' : 'ban'} size={18}
                    color={item.blocked ? COLORS.success : COLORS.error} />
                <Text style={[styles.blockText, { color: item.blocked ? COLORS.success : COLORS.error }]}>
                    {item.blocked ? 'Unblock' : 'Block'}
                </Text>
            </TouchableOpacity>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.white} />
                </TouchableOpacity>
                <Text style={styles.title}>Registered Users</Text>
                <Text style={styles.count}>{users.length}</Text>
            </View>

            <FlatList data={users} renderItem={renderUser} keyExtractor={item => item.id}
                contentContainerStyle={styles.list} showsVerticalScrollIndicator={false} />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: { paddingTop: 50, paddingHorizontal: SIZES.lg, paddingBottom: SIZES.md, flexDirection: 'row', alignItems: 'center' },
    backBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center', marginRight: SIZES.md },
    title: { flex: 1, fontSize: SIZES.fontXl, color: COLORS.white, ...FONTS.bold },
    count: { color: COLORS.textMuted, fontSize: SIZES.fontMd, backgroundColor: COLORS.surface, paddingHorizontal: SIZES.md, paddingVertical: 4, borderRadius: SIZES.radiusFull },
    list: { paddingHorizontal: SIZES.lg, paddingBottom: SIZES.xxxl },
    userCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: SIZES.radiusLg, padding: SIZES.md, marginBottom: SIZES.md, borderWidth: 1, borderColor: COLORS.border },
    avatar: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
    avatarText: { fontSize: SIZES.fontXl, color: COLORS.white, ...FONTS.bold },
    userInfo: { flex: 1, marginLeft: SIZES.md },
    userName: { fontSize: SIZES.fontBase, color: COLORS.white, ...FONTS.semiBold },
    userEmail: { fontSize: SIZES.fontSm, color: COLORS.textMuted, marginTop: 2 },
    userMeta: { flexDirection: 'row', marginTop: 4 },
    metaText: { fontSize: SIZES.fontXs, color: COLORS.textSecondary, marginRight: SIZES.md },
    blockBtn: { paddingHorizontal: SIZES.md, paddingVertical: SIZES.sm, borderRadius: SIZES.radiusMd, alignItems: 'center' },
    blockText: { fontSize: SIZES.fontXs, ...FONTS.bold, marginLeft: 2 },
});

export default ManageUsersScreen;
