import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES, FONTS } from '../constants/theme';

export const GradientButton = ({ title, onPress, loading, style, textStyle, colors, icon }) => (
    <TouchableOpacity onPress={onPress} disabled={loading} activeOpacity={0.8} style={style}>
        <LinearGradient
            colors={colors || COLORS.gradientPrimary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientButton}
        >
            {loading ? (
                <ActivityIndicator color={COLORS.white} />
            ) : (
                <View style={styles.buttonContent}>
                    {icon && <View style={styles.buttonIcon}>{icon}</View>}
                    <Text style={[styles.gradientButtonText, textStyle]}>{title}</Text>
                </View>
            )}
        </LinearGradient>
    </TouchableOpacity>
);

export const OutlineButton = ({ title, onPress, style, textStyle, icon }) => (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={[styles.outlineButton, style]}>
        <View style={styles.buttonContent}>
            {icon && <View style={styles.buttonIcon}>{icon}</View>}
            <Text style={[styles.outlineButtonText, textStyle]}>{title}</Text>
        </View>
    </TouchableOpacity>
);

export const Badge = ({ count, style }) => {
    if (!count || count <= 0) return null;
    return (
        <View style={[styles.badge, style]}>
            <Text style={styles.badgeText}>{count > 99 ? '99+' : count}</Text>
        </View>
    );
};

export const SectionHeader = ({ title, onSeeAll, style }) => (
    <View style={[styles.sectionHeader, style]}>
        <Text style={styles.sectionTitle}>{title}</Text>
        {onSeeAll && (
            <TouchableOpacity onPress={onSeeAll}>
                <Text style={styles.seeAllText}>See All →</Text>
            </TouchableOpacity>
        )}
    </View>
);

export const LoadingOverlay = ({ visible }) => {
    if (!visible) return null;
    return (
        <View style={styles.loadingOverlay}>
            <View style={styles.loadingBox}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Please wait...</Text>
            </View>
        </View>
    );
};

export const EmptyState = ({ icon, title, subtitle, action, actionTitle }) => (
    <View style={styles.emptyState}>
        <Text style={styles.emptyIcon}>{icon || '📦'}</Text>
        <Text style={styles.emptyTitle}>{title}</Text>
        {subtitle && <Text style={styles.emptySubtitle}>{subtitle}</Text>}
        {action && (
            <GradientButton title={actionTitle || 'Get Started'} onPress={action} style={{ marginTop: SIZES.lg }} />
        )}
    </View>
);

export const PriceTag = ({ price, originalPrice, size = 'md' }) => {
    const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
    return (
        <View style={styles.priceContainer}>
            <Text style={[styles.price, size === 'lg' && styles.priceLg]}>₹{price.toLocaleString()}</Text>
            {originalPrice && originalPrice > price && (
                <>
                    <Text style={[styles.originalPrice, size === 'lg' && styles.originalPriceLg]}>₹{originalPrice.toLocaleString()}</Text>
                    <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>{discount}% OFF</Text>
                    </View>
                </>
            )}
        </View>
    );
};

export const RatingStars = ({ rating, reviews }) => (
    <View style={styles.ratingContainer}>
        <Text style={styles.ratingStar}>⭐</Text>
        <Text style={styles.ratingText}>{rating}</Text>
        {reviews !== undefined && (
            <Text style={styles.reviewsText}>({reviews})</Text>
        )}
    </View>
);

const styles = StyleSheet.create({
    gradientButton: {
        paddingVertical: SIZES.base,
        paddingHorizontal: SIZES.xl,
        borderRadius: SIZES.radiusLg,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 52,
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    buttonIcon: {
        marginRight: SIZES.sm,
    },
    gradientButtonText: {
        color: COLORS.white,
        fontSize: SIZES.fontBase,
        ...FONTS.semiBold,
        letterSpacing: 0.5,
    },
    outlineButton: {
        paddingVertical: SIZES.base,
        paddingHorizontal: SIZES.xl,
        borderRadius: SIZES.radiusLg,
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: 52,
        borderWidth: 1.5,
        borderColor: COLORS.primary,
    },
    outlineButtonText: {
        color: COLORS.primary,
        fontSize: SIZES.fontBase,
        ...FONTS.semiBold,
    },
    badge: {
        position: 'absolute',
        top: -6,
        right: -6,
        backgroundColor: COLORS.secondary,
        borderRadius: SIZES.radiusFull,
        minWidth: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4,
    },
    badgeText: {
        color: COLORS.white,
        fontSize: SIZES.fontXs,
        ...FONTS.bold,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SIZES.lg,
        marginTop: SIZES.xl,
        marginBottom: SIZES.md,
    },
    sectionTitle: {
        fontSize: SIZES.fontXl,
        color: COLORS.text,
        ...FONTS.bold,
    },
    seeAllText: {
        color: COLORS.primary,
        fontSize: SIZES.fontMd,
        ...FONTS.medium,
    },
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: COLORS.overlay,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    loadingBox: {
        backgroundColor: COLORS.surface,
        borderRadius: SIZES.radiusLg,
        padding: SIZES.xxl,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    loadingText: {
        color: COLORS.textSecondary,
        marginTop: SIZES.md,
        fontSize: SIZES.fontMd,
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: SIZES.xxl,
    },
    emptyIcon: {
        fontSize: 64,
        marginBottom: SIZES.lg,
    },
    emptyTitle: {
        fontSize: SIZES.fontXl,
        color: COLORS.text,
        ...FONTS.bold,
        textAlign: 'center',
    },
    emptySubtitle: {
        fontSize: SIZES.fontMd,
        color: COLORS.textSecondary,
        textAlign: 'center',
        marginTop: SIZES.sm,
        lineHeight: 22,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    price: {
        fontSize: SIZES.fontLg,
        color: COLORS.text,
        ...FONTS.bold,
    },
    priceLg: {
        fontSize: SIZES.fontXxl,
    },
    originalPrice: {
        fontSize: SIZES.fontSm,
        color: COLORS.textMuted,
        textDecorationLine: 'line-through',
        marginLeft: SIZES.sm,
    },
    originalPriceLg: {
        fontSize: SIZES.fontBase,
    },
    discountBadge: {
        backgroundColor: 'rgba(16, 185, 129, 0.15)',
        paddingHorizontal: SIZES.sm,
        paddingVertical: 2,
        borderRadius: SIZES.radiusSm,
        marginLeft: SIZES.sm,
    },
    discountText: {
        color: COLORS.success,
        fontSize: SIZES.fontXs,
        ...FONTS.bold,
    },
    ratingContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingStar: {
        fontSize: 14,
        marginRight: 2,
    },
    ratingText: {
        fontSize: SIZES.fontSm,
        color: COLORS.accent,
        ...FONTS.semiBold,
        marginRight: 4,
    },
    reviewsText: {
        fontSize: SIZES.fontSm,
        color: COLORS.textMuted,
    },
});
