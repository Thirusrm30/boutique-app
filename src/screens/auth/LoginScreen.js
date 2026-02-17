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
    Dimensions,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import { GradientButton } from '../../components/SharedComponents';
import useAuthStore from '../../store/authStore';
import { useShallow } from 'zustand/shallow';

const { width, height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const { login, isLoading, error, clearError } = useAuthStore(useShallow(state => ({ login: state.login, isLoading: state.isLoading, error: state.error, clearError: state.clearError })));

    const handleLogin = async () => {
        if (!email.trim() || !password.trim()) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        clearError();
        const result = await login(email.trim(), password);
        if (!result.success && error) {
            Alert.alert('Login Failed', error);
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
                        {/* Logo Area */}
                        <View style={styles.logoContainer}>
                            <LinearGradient
                                colors={COLORS.gradientPrimary}
                                style={styles.logoGradient}
                            >
                                <Text style={styles.logoIcon}>👗</Text>
                            </LinearGradient>
                            <Text style={styles.appName}>BOUTIQUE</Text>
                            <Text style={styles.tagline}>Premium Fashion Store</Text>
                        </View>

                        {/* Form */}
                        <View style={styles.formContainer}>
                            <Text style={styles.welcomeText}>Welcome Back</Text>
                            <Text style={styles.subtitleText}>Sign in to continue shopping</Text>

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

                            <TouchableOpacity style={styles.forgotPassword}>
                                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                            </TouchableOpacity>

                            <GradientButton
                                title="Sign In"
                                onPress={handleLogin}
                                loading={isLoading}
                                style={styles.loginButton}
                            />

                            {/* Demo credentials hint */}
                            <View style={styles.demoHint}>
                                <Text style={styles.demoHintTitle}>Demo Credentials</Text>
                                <Text style={styles.demoHintText}>Admin: admin@boutique.com / admin123</Text>
                                <Text style={styles.demoHintText}>User: Any email / any password</Text>
                            </View>

                            <View style={styles.divider}>
                                <View style={styles.dividerLine} />
                                <Text style={styles.dividerText}>OR</Text>
                                <View style={styles.dividerLine} />
                            </View>

                            <TouchableOpacity
                                style={styles.registerLink}
                                onPress={() => navigation.navigate('Register')}
                            >
                                <Text style={styles.registerLinkText}>
                                    Don't have an account?{' '}
                                    <Text style={styles.registerLinkBold}>Sign Up</Text>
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
        justifyContent: 'center',
        paddingHorizontal: SIZES.xl,
        paddingVertical: SIZES.xxxl,
    },
    logoContainer: {
        alignItems: 'center',
        marginBottom: SIZES.xxxl,
    },
    logoGradient: {
        width: 80,
        height: 80,
        borderRadius: SIZES.radiusXl,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SIZES.lg,
    },
    logoIcon: {
        fontSize: 36,
    },
    appName: {
        fontSize: SIZES.fontDisplay,
        color: COLORS.white,
        ...FONTS.extraBold,
        letterSpacing: 6,
    },
    tagline: {
        fontSize: SIZES.fontMd,
        color: COLORS.primaryLight,
        ...FONTS.medium,
        marginTop: 4,
        letterSpacing: 2,
    },
    formContainer: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: SIZES.radiusXl,
        padding: SIZES.xl,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    welcomeText: {
        fontSize: SIZES.fontXxl,
        color: COLORS.white,
        ...FONTS.bold,
        marginBottom: 4,
    },
    subtitleText: {
        fontSize: SIZES.fontMd,
        color: COLORS.textSecondary,
        marginBottom: SIZES.xl,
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
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: SIZES.lg,
    },
    forgotPasswordText: {
        color: COLORS.primaryLight,
        fontSize: SIZES.fontSm,
        ...FONTS.medium,
    },
    loginButton: {
        marginBottom: SIZES.lg,
    },
    demoHint: {
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        borderRadius: SIZES.radiusMd,
        padding: SIZES.md,
        borderWidth: 1,
        borderColor: 'rgba(139, 92, 246, 0.2)',
        marginBottom: SIZES.lg,
    },
    demoHintTitle: {
        color: COLORS.primaryLight,
        fontSize: SIZES.fontSm,
        ...FONTS.bold,
        marginBottom: 4,
    },
    demoHintText: {
        color: COLORS.textSecondary,
        fontSize: SIZES.fontXs,
        ...FONTS.medium,
        lineHeight: 18,
    },
    divider: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SIZES.lg,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    dividerText: {
        color: COLORS.textMuted,
        fontSize: SIZES.fontSm,
        paddingHorizontal: SIZES.md,
    },
    registerLink: {
        alignItems: 'center',
    },
    registerLinkText: {
        color: COLORS.textSecondary,
        fontSize: SIZES.fontMd,
    },
    registerLinkBold: {
        color: COLORS.primary,
        ...FONTS.bold,
    },
});

export default LoginScreen;
