import React, { useState } from 'react';
import {
    View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import { GradientButton } from '../../components/SharedComponents';
import useAuthStore from '../../store/authStore';
import { useShallow } from 'zustand/shallow';

const ProfileScreen = ({ navigation }) => {
    const { user, userProfile, updateProfile, logout } = useAuthStore(useShallow(state => ({ user: state.user, userProfile: state.userProfile, updateProfile: state.updateProfile, logout: state.logout })));
    const [editing, setEditing] = useState(false);
    const [name, setName] = useState(userProfile?.displayName || '');
    const [phone, setPhone] = useState(userProfile?.phone || '');
    const [address, setAddress] = useState(userProfile?.address || '');

    const handleSave = async () => {
        const result = await updateProfile({ displayName: name, phone, address });
        if (result.success) {
            setEditing(false);
            Alert.alert('Success', 'Profile updated!');
        }
    };

    const handleLogout = () => {
        Alert.alert('Logout', 'Are you sure?', [
            { text: 'Cancel' },
            { text: 'Logout', onPress: logout, style: 'destructive' },
        ]);
    };

    const menuItems = [
        { icon: 'bag-outline', label: 'My Orders', onPress: () => navigation.navigate('Orders') },
        { icon: 'heart-outline', label: 'Wishlist', onPress: () => { } },
        { icon: 'card-outline', label: 'Payment Methods', onPress: () => { } },
        { icon: 'help-circle-outline', label: 'Help & Support', onPress: () => { } },
        { icon: 'information-circle-outline', label: 'About', onPress: () => { } },
    ];

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <LinearGradient colors={['#1A1A2E', COLORS.background]} style={styles.headerGradient}>
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>Profile</Text>
                </View>
                <View style={styles.profileCard}>
                    <LinearGradient colors={COLORS.gradientPrimary} style={styles.avatar}>
                        <Text style={styles.avatarText}>{(userProfile?.displayName || 'U')[0].toUpperCase()}</Text>
                    </LinearGradient>
                    <Text style={styles.userName}>{userProfile?.displayName || 'User'}</Text>
                    <Text style={styles.userEmail}>{user?.email}</Text>
                    <TouchableOpacity style={styles.editToggle} onPress={() => setEditing(!editing)}>
                        <Ionicons name={editing ? 'close' : 'create-outline'} size={16} color={COLORS.primary} />
                        <Text style={styles.editToggleText}>{editing ? 'Cancel' : 'Edit Profile'}</Text>
                    </TouchableOpacity>
                </View>
            </LinearGradient>

            {editing ? (
                <View style={styles.editSection}>
                    <Text style={styles.inputLabel}>Full Name</Text>
                    <TextInput style={styles.input} value={name} onChangeText={setName} placeholderTextColor={COLORS.textMuted} />
                    <Text style={styles.inputLabel}>Phone</Text>
                    <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholderTextColor={COLORS.textMuted} />
                    <Text style={styles.inputLabel}>Address</Text>
                    <TextInput style={[styles.input, styles.textArea]} value={address} onChangeText={setAddress} multiline placeholderTextColor={COLORS.textMuted} />
                    <GradientButton title="Save Changes" onPress={handleSave} style={{ marginTop: SIZES.md }} />
                </View>
            ) : (
                <View style={styles.menuSection}>
                    {menuItems.map((item, idx) => (
                        <TouchableOpacity key={idx} style={styles.menuItem} onPress={item.onPress}>
                            <View style={styles.menuIconBox}>
                                <Ionicons name={item.icon} size={22} color={COLORS.primary} />
                            </View>
                            <Text style={styles.menuLabel}>{item.label}</Text>
                            <Ionicons name="chevron-forward" size={20} color={COLORS.textMuted} />
                        </TouchableOpacity>
                    ))}
                    <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                        <Ionicons name="log-out-outline" size={22} color={COLORS.error} />
                        <Text style={styles.logoutText}>Logout</Text>
                    </TouchableOpacity>
                </View>
            )}
            <View style={{ height: 100 }} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    headerGradient: { paddingBottom: SIZES.lg },
    header: { paddingTop: 50, paddingHorizontal: SIZES.lg, paddingBottom: SIZES.md },
    headerTitle: { fontSize: SIZES.fontXxl, color: COLORS.white, ...FONTS.bold },
    profileCard: { alignItems: 'center', padding: SIZES.lg },
    avatar: { width: 80, height: 80, borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: SIZES.md },
    avatarText: { fontSize: SIZES.fontXxxl, color: COLORS.white, ...FONTS.bold },
    userName: { fontSize: SIZES.fontXl, color: COLORS.white, ...FONTS.bold },
    userEmail: { fontSize: SIZES.fontMd, color: COLORS.textSecondary, marginTop: 2 },
    editToggle: { flexDirection: 'row', alignItems: 'center', marginTop: SIZES.md },
    editToggleText: { color: COLORS.primary, fontSize: SIZES.fontSm, ...FONTS.medium },
    editSection: { paddingHorizontal: SIZES.lg, paddingTop: SIZES.lg },
    inputLabel: { color: COLORS.textSecondary, fontSize: SIZES.fontSm, marginBottom: 4, ...FONTS.medium },
    input: { backgroundColor: COLORS.surface, borderRadius: SIZES.radiusMd, padding: SIZES.base, color: COLORS.white, fontSize: SIZES.fontBase, borderWidth: 1, borderColor: COLORS.border, marginBottom: SIZES.md },
    textArea: { height: 80, textAlignVertical: 'top' },
    menuSection: { paddingHorizontal: SIZES.lg, paddingTop: SIZES.lg },
    menuItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: SIZES.radiusMd, padding: SIZES.base, marginBottom: SIZES.sm, borderWidth: 1, borderColor: COLORS.border },
    menuIconBox: { width: 40, height: 40, borderRadius: SIZES.radiusMd, backgroundColor: 'rgba(139,92,246,0.1)', justifyContent: 'center', alignItems: 'center', marginRight: SIZES.md },
    menuLabel: { flex: 1, fontSize: SIZES.fontBase, color: COLORS.white, ...FONTS.medium },
    logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: SIZES.xl, padding: SIZES.base },
    logoutText: { color: COLORS.error, fontSize: SIZES.fontBase, ...FONTS.semiBold },
});

export default ProfileScreen;
