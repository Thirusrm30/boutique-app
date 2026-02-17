import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ScrollView,
    FlatList,
    Image,
    Dimensions,
    RefreshControl,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS, SHADOWS } from '../../constants/theme';
import { SectionHeader, Badge } from '../../components/SharedComponents';
import BannerCarousel from '../../components/BannerCarousel';
import ProductCard from '../../components/ProductCard';
import useProductStore from '../../store/productStore';
import useCartStore from '../../store/cartStore';
import useAuthStore from '../../store/authStore';
import { useShallow } from 'zustand/shallow';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [refreshing, setRefreshing] = useState(false);
    const { products, featuredProducts, categories, fetchProducts } = useProductStore(useShallow(state => ({ products: state.products, featuredProducts: state.featuredProducts, categories: state.categories, fetchProducts: state.fetchProducts })));
    const cartItems = useCartStore(state => state.items);
    const user = useAuthStore(state => state.user);

    const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const onRefresh = async () => {
        setRefreshing(true);
        await fetchProducts();
        setRefreshing(false);
    };

    const handleSearch = () => {
        if (searchQuery.trim()) {
            navigation.navigate('Search', { query: searchQuery.trim() });
        }
    };

    const handleProductPress = (product) => {
        navigation.navigate('ProductDetails', { productId: product.id });
    };

    const handleCategoryPress = (category) => {
        navigation.navigate('CategoryProducts', { categoryId: category.id, categoryName: category.name });
    };

    return (
        <View style={styles.container}>
            <StatusBar style="light" />

            {/* Header */}
            <LinearGradient
                colors={['#1A1A2E', COLORS.background]}
                style={styles.header}
            >
                <View style={styles.headerTop}>
                    <View>
                        <Text style={styles.greeting}>Hello, {user?.displayName?.split(' ')[0] || 'Fashionista'} 👋</Text>
                        <Text style={styles.subtitle}>Find your perfect style</Text>
                    </View>
                    <View style={styles.headerActions}>
                        <TouchableOpacity
                            style={styles.iconButton}
                            onPress={() => navigation.navigate('Cart')}
                        >
                            <Ionicons name="bag-outline" size={24} color={COLORS.white} />
                            <Badge count={cartCount} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Search Bar */}
                <TouchableOpacity
                    style={styles.searchBar}
                    onPress={() => navigation.navigate('Search', { query: '' })}
                    activeOpacity={0.8}
                >
                    <Ionicons name="search" size={20} color={COLORS.textMuted} />
                    <Text style={styles.searchPlaceholder}>Search for dresses, sarees...</Text>
                    <View style={styles.searchFilter}>
                        <Ionicons name="options-outline" size={18} color={COLORS.primary} />
                    </View>
                </TouchableOpacity>
            </LinearGradient>

            <ScrollView
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />
                }
            >
                {/* Banner Carousel */}
                <BannerCarousel />

                {/* Categories */}
                <SectionHeader title="Categories" />
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoriesContainer}
                >
                    {categories.map((category) => (
                        <TouchableOpacity
                            key={category.id}
                            style={styles.categoryCard}
                            onPress={() => handleCategoryPress(category)}
                            activeOpacity={0.85}
                        >
                            <LinearGradient
                                colors={[category.color + '30', category.color + '10']}
                                style={styles.categoryGradient}
                            >
                                <Image source={{ uri: category.image }} style={styles.categoryImage} />
                                <LinearGradient
                                    colors={['transparent', 'rgba(0,0,0,0.7)']}
                                    style={styles.categoryOverlay}
                                >
                                    <Text style={styles.categoryEmoji}>{category.icon}</Text>
                                    <Text style={styles.categoryName}>{category.name}</Text>
                                </LinearGradient>
                            </LinearGradient>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Featured Products */}
                <SectionHeader
                    title="Featured ✨"
                    onSeeAll={() => navigation.navigate('Search', { query: '', featured: true })}
                />
                <FlatList
                    data={featuredProducts}
                    renderItem={({ item }) => (
                        <ProductCard product={item} onPress={handleProductPress} />
                    )}
                    keyExtractor={item => item.id}
                    numColumns={2}
                    scrollEnabled={false}
                    contentContainerStyle={styles.productsGrid}
                    columnWrapperStyle={styles.productsRow}
                />

                {/* New Arrivals */}
                <SectionHeader
                    title="New Arrivals 🆕"
                    onSeeAll={() => navigation.navigate('Search', { query: '' })}
                />
                <FlatList
                    data={products.slice(0, 6)}
                    renderItem={({ item }) => (
                        <ProductCard product={item} onPress={handleProductPress} />
                    )}
                    keyExtractor={item => item.id}
                    numColumns={2}
                    scrollEnabled={false}
                    contentContainerStyle={styles.productsGrid}
                    columnWrapperStyle={styles.productsRow}
                />

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        paddingTop: 50,
        paddingBottom: SIZES.lg,
        paddingHorizontal: SIZES.lg,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SIZES.lg,
    },
    greeting: {
        fontSize: SIZES.fontXl,
        color: COLORS.white,
        ...FONTS.bold,
    },
    subtitle: {
        fontSize: SIZES.fontMd,
        color: COLORS.textSecondary,
        marginTop: 2,
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.08)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderRadius: SIZES.radiusLg,
        paddingHorizontal: SIZES.base,
        paddingVertical: SIZES.md,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    searchPlaceholder: {
        flex: 1,
        color: COLORS.textMuted,
        marginLeft: SIZES.sm,
        fontSize: SIZES.fontMd,
    },
    searchFilter: {
        width: 36,
        height: 36,
        borderRadius: SIZES.radiusMd,
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    categoriesContainer: {
        paddingHorizontal: SIZES.lg,
    },
    categoryCard: {
        width: 130,
        height: 160,
        borderRadius: SIZES.radiusLg,
        overflow: 'hidden',
        ...SHADOWS.small,
    },
    categoryGradient: {
        flex: 1,
    },
    categoryImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    categoryOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: SIZES.md,
    },
    categoryEmoji: {
        fontSize: 28,
        marginBottom: 4,
    },
    categoryName: {
        fontSize: SIZES.fontMd,
        color: COLORS.white,
        ...FONTS.bold,
    },
    productsGrid: {
        paddingHorizontal: SIZES.lg,
    },
    productsRow: {
        justifyContent: 'space-between',
    },
});

export default HomeScreen;
