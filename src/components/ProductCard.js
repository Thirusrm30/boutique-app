import React from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES, FONTS, SHADOWS } from '../constants/theme';
import { PriceTag, RatingStars } from './SharedComponents';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 52) / 2;

const ProductCard = ({ product, onPress }) => {
    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={() => onPress(product)}
            activeOpacity={0.85}
        >
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: product.image }}
                    style={styles.image}
                    resizeMode="cover"
                />
                {discount > 0 && (
                    <LinearGradient
                        colors={COLORS.gradientPrimary}
                        style={styles.discountTag}
                    >
                        <Text style={styles.discountText}>{discount}% OFF</Text>
                    </LinearGradient>
                )}
                {product.stock <= 5 && product.stock > 0 && (
                    <View style={styles.lowStockTag}>
                        <Text style={styles.lowStockText}>Only {product.stock} left</Text>
                    </View>
                )}
                {product.stock === 0 && (
                    <View style={styles.outOfStockOverlay}>
                        <Text style={styles.outOfStockText}>OUT OF STOCK</Text>
                    </View>
                )}
            </View>
            <View style={styles.info}>
                <Text style={styles.name} numberOfLines={1}>{product.name}</Text>
                <RatingStars rating={product.rating} reviews={product.reviews} />
                <View style={styles.priceRow}>
                    <Text style={styles.price}>₹{product.price.toLocaleString()}</Text>
                    {product.originalPrice && product.originalPrice > product.price && (
                        <Text style={styles.originalPrice}>₹{product.originalPrice.toLocaleString()}</Text>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        width: CARD_WIDTH,
        backgroundColor: COLORS.surface,
        borderRadius: SIZES.radiusLg,
        overflow: 'hidden',
        marginBottom: SIZES.base,
        borderWidth: 1,
        borderColor: COLORS.border,
        ...SHADOWS.small,
    },
    imageContainer: {
        width: '100%',
        height: CARD_WIDTH * 1.2,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    discountTag: {
        position: 'absolute',
        top: SIZES.sm,
        left: SIZES.sm,
        paddingHorizontal: SIZES.sm,
        paddingVertical: 3,
        borderRadius: SIZES.radiusFull,
    },
    discountText: {
        color: COLORS.white,
        fontSize: SIZES.fontXs,
        ...FONTS.bold,
    },
    lowStockTag: {
        position: 'absolute',
        bottom: SIZES.sm,
        left: SIZES.sm,
        backgroundColor: 'rgba(245, 158, 11, 0.9)',
        paddingHorizontal: SIZES.sm,
        paddingVertical: 3,
        borderRadius: SIZES.radiusFull,
    },
    lowStockText: {
        color: COLORS.white,
        fontSize: SIZES.fontXs,
        ...FONTS.bold,
    },
    outOfStockOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    outOfStockText: {
        color: COLORS.white,
        fontSize: SIZES.fontBase,
        ...FONTS.bold,
        letterSpacing: 2,
    },
    info: {
        padding: SIZES.md,
    },
    name: {
        fontSize: SIZES.fontMd,
        color: COLORS.text,
        ...FONTS.semiBold,
        marginBottom: 4,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
    },
    price: {
        fontSize: SIZES.fontBase,
        color: COLORS.primary,
        ...FONTS.bold,
    },
    originalPrice: {
        fontSize: SIZES.fontSm,
        color: COLORS.textMuted,
        textDecorationLine: 'line-through',
        marginLeft: SIZES.sm,
    },
});

export default ProductCard;
