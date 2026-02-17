import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import { GradientButton } from '../../components/SharedComponents';
import useAuthStore from '../../store/authStore';
import { useShallow } from 'zustand/shallow';

const RegisterScreen = ({ navigation }) => {
    const [displayName, setDisplayName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { register, isLoading, error, clearError } = useAuthStore(useShallow(state => ({ register: state.register, isLoading: state.isLoading, error: state.error, clearError: state.clearError })));

    const handleRegister = async () => {
        if (!displayName.trim() || !email.trim() || !password.trim()) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        }
        if (password.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters');
            return;
        }
        clearError();
        const result = await register(email.trim(), password, displayName.trim());
        if (!result.success) {
            Alert.alert('Registration Failed', error || 'Something went wrong');
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            <LinearGradient
                colors={['#1A1A2E', '#16213E', '#0F3460']}
                style={styles.background}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.keyboardView}
                >
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Header */}
                        <View style={styles.header}>
                            <TouchableOpacity
                                style={styles.backButton}
                                onPress={() => navigation.goBack()}
                            >
                                <Ionicons name="arrow-back" size={24} color={COLORS.white} />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.logoContainer}>
                            <LinearGradient
                                colors={COLORS.gradientPrimary}
                                style={styles.logoGradient}
                            >
                                <Text style={styles.logoIcon}>✨</Text>
                            </LinearGradient>
                            <Text style={styles.headerTitle}>Create Account</Text>
                            <Text style={styles.headerSubtitle}>Join the fashion community</Text>
                        </View>

                        {/* Form */}
                        <View style={styles.formContainer}>
                            <View style={styles.inputWrapper}>
                                <Ionicons name="person-outline" size={20} color={COLORS.textMuted} style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Full Name"
                                    placeholderTextColor={COLORS.textMuted}
                                    value={displayName}
                                    onChangeText={setDisplayName}
                                />
                            </View>

                            <View style={styles.inputWrapper}>
                                <Ionicons name="mail-outline" size={20} color={COLORS.textMuted} style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Email address"
                                    placeholderTextColor={COLORS.textMuted}
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                            </View>

                            <View style={styles.inputWrapper}>
                                <Ionicons name="lock-closed-outline" size={20} color={COLORS.textMuted} style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Password"
                                    placeholderTextColor={COLORS.textMuted}
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry={!showPassword}
                                />
                                <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeIcon}>
                                    <Ionicons
                                        name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                                        size={20}
                                        color={COLORS.textMuted}
                                    />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.inputWrapper}>
                                <Ionicons name="shield-checkmark-outline" size={20} color={COLORS.textMuted} style={styles.inputIcon} />
                                <TextInput
                                    style={styles.input}
                                    placeholder="Confirm Password"
                                    placeholderTextColor={COLORS.textMuted}
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    secureTextEntry={!showPassword}
                                />
                            </View>

                            <GradientButton
                                title="Create Account"
                                onPress={handleRegister}
                                loading={isLoading}
                                style={styles.registerButton}
                            />

                            <TouchableOpacity
                                style={styles.loginLink}
                                onPress={() => navigation.goBack()}
                            >
                                <Text style={styles.loginLinkText}>
                                    Already have an account?{' '}
                                    <Text style={styles.loginLinkBold}>Sign In</Text>
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </LinearGradient>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    background: {
        flex: 1,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: SIZES.xl,
        paddingBottom: SIZES.xxxl,
    },
    header: {
        paddingTop: 50,
        marginBottom: SIZES.lg,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: SIZES.xxl,
    },
    logoGradient: {
        width: 70,
        height: 70,
        borderRadius: SIZES.radiusXl,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SIZES.lg,
    },
    logoIcon: {
        fontSize: 32,
    },
    headerTitle: {
        fontSize: SIZES.fontXxxl,
        color: COLORS.white,
        ...FONTS.bold,
    },
    headerSubtitle: {
        fontSize: SIZES.fontMd,
        color: COLORS.textSecondary,
        marginTop: 4,
    },
    formContainer: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: SIZES.radiusXl,
        padding: SIZES.xl,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.06)',
        borderRadius: SIZES.radiusMd,
        marginBottom: SIZES.base,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
        paddingHorizontal: SIZES.base,
    },
    inputIcon: {
        marginRight: SIZES.sm,
    },
    input: {
        flex: 1,
        color: COLORS.white,
        fontSize: SIZES.fontBase,
        paddingVertical: SIZES.base,
    },
    eyeIcon: {
        padding: SIZES.xs,
    },
    registerButton: {
        marginTop: SIZES.lg,
        marginBottom: SIZES.lg,
    },
    loginLink: {
        alignItems: 'center',
    },
    loginLinkText: {
        color: COLORS.textSecondary,
        fontSize: SIZES.fontMd,
    },
    loginLinkBold: {
        color: COLORS.primary,
        ...FONTS.bold,
    },
});

export default RegisterScreen;
