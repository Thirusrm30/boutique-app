import React, { useState } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Dimensions,
    Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../../constants/theme';
import { GradientButton, PriceTag, RatingStars } from '../../components/SharedComponents';
import useProductStore from '../../store/productStore';
import useCartStore from '../../store/cartStore';

const { width } = Dimensions.get('window');

const ProductDetailsScreen = ({ route, navigation }) => {
    const { productId } = route.params;
    const products = useProductStore(state => state.products);
    const product = products.find(p => p.id === productId);
    const addToCart = useCartStore(state => state.addToCart);
    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);
    const [quantity, setQuantity] = useState(1);

    if (!product) {
        return (
            <View style={styles.errorContainer}>
                <Text style={styles.errorText}>Product not found</Text>
            </View>
        );
    }

    const handleAddToCart = () => {
        if (product.sizes && product.sizes.length > 0 && !selectedSize) {
            Alert.alert('Select Size', 'Please select a size before adding to cart');
            return;
        }
        addToCart(product, quantity, selectedSize, selectedColor);
        Alert.alert(
            'Added to Cart! 🎉',
            `${product.name} has been added to your cart.`,
            [
                { text: 'Continue Shopping', style: 'cancel' },
                { text: 'Go to Cart', onPress: () => navigation.navigate('Cart') },
            ]
        );
    };

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Image */}
                <View style={styles.imageContainer}>
                    <Image source={{ uri: product.image }} style={styles.image} />
                    <LinearGradient
                        colors={['rgba(0,0,0,0.3)', 'transparent', 'transparent', 'rgba(15,15,26,1)']}
                        style={styles.imageGradient}
                    />
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Ionicons name="arrow-back" size={24} color={COLORS.white} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.shareButton}>
                        <Ionicons name="heart-outline" size={24} color={COLORS.white} />
                    </TouchableOpacity>
                </View>

                {/* Details */}
                <View style={styles.detailsContainer}>
                    {/* Category Tag */}
                    <View style={styles.categoryTag}>
                        <Text style={styles.categoryTagText}>
                            {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                        </Text>
                    </View>

                    <Text style={styles.productName}>{product.name}</Text>

                    <View style={styles.ratingRow}>
                        <RatingStars rating={product.rating} reviews={product.reviews} />
                        <View style={styles.stockBadge}>
                            <View style={[styles.stockDot, { backgroundColor: product.stock > 0 ? COLORS.success : COLORS.error }]} />
                            <Text style={styles.stockText}>
                                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                            </Text>
                        </View>
                    </View>

                    {/* Price */}
                    <View style={styles.priceSection}>
                        <PriceTag price={product.price} originalPrice={product.originalPrice} size="lg" />
                    </View>

                    {/* Description */}
                    <View style={styles.descriptionSection}>
                        <Text style={styles.sectionTitle}>Description</Text>
                        <Text style={styles.description}>{product.description}</Text>
                    </View>

                    {/* Size Selection */}
                    {product.sizes && product.sizes.length > 0 && (
                        <View style={styles.optionSection}>
                            <Text style={styles.sectionTitle}>Size</Text>
                            <View style={styles.optionsRow}>
                                {product.sizes.map((size) => (
                                    <TouchableOpacity
                                        key={size}
                                        style={[
                                            styles.sizeOption,
                                            selectedSize === size && styles.sizeOptionSelected,
                                        ]}
                                        onPress={() => setSelectedSize(size)}
                                    >
                                        <Text style={[
                                            styles.sizeOptionText,
                                            selectedSize === size && styles.sizeOptionTextSelected,
                                        ]}>
                                            {size}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Color Selection */}
                    {product.colors && product.colors.length > 0 && (
                        <View style={styles.optionSection}>
                            <Text style={styles.sectionTitle}>Color</Text>
                            <View style={styles.optionsRow}>
                                {product.colors.map((color) => (
                                    <TouchableOpacity
                                        key={color}
                                        style={[
                                            styles.colorOption,
                                            selectedColor === color && styles.colorOptionSelected,
                                        ]}
                                        onPress={() => setSelectedColor(color)}
                                    >
                                        <Text style={[
                                            styles.colorOptionText,
                                            selectedColor === color && styles.colorOptionTextSelected,
                                        ]}>
                                            {color}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Quantity */}
                    <View style={styles.optionSection}>
                        <Text style={styles.sectionTitle}>Quantity</Text>
                        <View style={styles.quantityRow}>
                            <TouchableOpacity
                                style={styles.quantityButton}
                                onPress={() => setQuantity(Math.max(1, quantity - 1))}
                            >
                                <Ionicons name="remove" size={20} color={COLORS.text} />
                            </TouchableOpacity>
                            <Text style={styles.quantityText}>{quantity}</Text>
                            <TouchableOpacity
                                style={styles.quantityButton}
                                onPress={() => setQuantity(Math.min(product.stock, quantity + 1))}
                            >
                                <Ionicons name="add" size={20} color={COLORS.text} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Bar */}
            <View style={styles.bottomBar}>
                <View style={styles.bottomPrice}>
                    <Text style={styles.bottomPriceLabel}>Total</Text>
                    <Text style={styles.bottomPriceValue}>₹{(product.price * quantity).toLocaleString()}</Text>
                </View>
                <GradientButton
                    title="Add to Cart"
                    onPress={handleAddToCart}
                    style={styles.addToCartButton}
                    icon={<Ionicons name="bag-add" size={20} color={COLORS.white} />}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    errorContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    errorText: {
        color: COLORS.textSecondary,
        fontSize: SIZES.fontLg,
    },
    imageContainer: {
        width: '100%',
        height: width * 1.1,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    imageGradient: {
        ...StyleSheet.absoluteFillObject,
    },
    backButton: {
        position: 'absolute',
        top: 50,
        left: SIZES.lg,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    shareButton: {
        position: 'absolute',
        top: 50,
        right: SIZES.lg,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    detailsContainer: {
        padding: SIZES.lg,
        marginTop: -SIZES.xxl,
    },
    categoryTag: {
        alignSelf: 'flex-start',
        backgroundColor: 'rgba(139, 92, 246, 0.15)',
        paddingHorizontal: SIZES.md,
        paddingVertical: 4,
        borderRadius: SIZES.radiusFull,
        marginBottom: SIZES.sm,
    },
    categoryTagText: {
        color: COLORS.primaryLight,
        fontSize: SIZES.fontSm,
        ...FONTS.semiBold,
    },
    productName: {
        fontSize: SIZES.fontXxl,
        color: COLORS.white,
        ...FONTS.bold,
        marginBottom: SIZES.sm,
    },
    ratingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SIZES.lg,
    },
    stockBadge: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    stockDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },
    stockText: {
        color: COLORS.textSecondary,
        fontSize: SIZES.fontSm,
        ...FONTS.medium,
    },
    priceSection: {
        marginBottom: SIZES.lg,
        paddingBottom: SIZES.lg,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    descriptionSection: {
        marginBottom: SIZES.lg,
    },
    sectionTitle: {
        fontSize: SIZES.fontLg,
        color: COLORS.white,
        ...FONTS.bold,
        marginBottom: SIZES.sm,
    },
    description: {
        fontSize: SIZES.fontMd,
        color: COLORS.textSecondary,
        lineHeight: 22,
    },
    optionSection: {
        marginBottom: SIZES.lg,
    },
    optionsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -SIZES.xs,
    },
    sizeOption: {
        paddingHorizontal: SIZES.lg,
        paddingVertical: SIZES.sm,
        borderRadius: SIZES.radiusMd,
        borderWidth: 1.5,
        borderColor: COLORS.border,
        backgroundColor: COLORS.surface,
        marginRight: SIZES.sm,
        marginBottom: SIZES.sm,
    },
    sizeOptionSelected: {
        borderColor: COLORS.primary,
        backgroundColor: 'rgba(139, 92, 246, 0.15)',
    },
    sizeOptionText: {
        color: COLORS.textSecondary,
        fontSize: SIZES.fontMd,
        ...FONTS.medium,
    },
    sizeOptionTextSelected: {
        color: COLORS.primary,
        ...FONTS.bold,
    },
    colorOption: {
        paddingHorizontal: SIZES.base,
        paddingVertical: SIZES.sm,
        borderRadius: SIZES.radiusMd,
        borderWidth: 1.5,
        borderColor: COLORS.border,
        backgroundColor: COLORS.surface,
        marginRight: SIZES.sm,
        marginBottom: SIZES.sm,
    },
    colorOptionSelected: {
        borderColor: COLORS.secondary,
        backgroundColor: 'rgba(236, 72, 153, 0.15)',
    },
    colorOptionText: {
        color: COLORS.textSecondary,
        fontSize: SIZES.fontMd,
        ...FONTS.medium,
    },
    colorOptionTextSelected: {
        color: COLORS.secondary,
        ...FONTS.bold,
    },
    quantityRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    quantityButton: {
        width: 40,
        height: 40,
        borderRadius: SIZES.radiusMd,
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: SIZES.sm,
    },
    quantityText: {
        fontSize: SIZES.fontXl,
        color: COLORS.white,
        ...FONTS.bold,
        minWidth: 30,
        textAlign: 'center',
    },
    bottomBar: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SIZES.lg,
        backgroundColor: COLORS.surface,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingBottom: SIZES.xxl,
    },
    bottomPrice: {
        flex: 1,
    },
    bottomPriceLabel: {
        color: COLORS.textMuted,
        fontSize: SIZES.fontSm,
        ...FONTS.medium,
    },
    bottomPriceValue: {
        color: COLORS.white,
        fontSize: SIZES.fontXl,
        ...FONTS.bold,
    },
    addToCartButton: {
        flex: 1.2,
    },
});

export default ProductDetailsScreen;
