import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    FlatList,
    TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import ProductCard from '../../components/ProductCard';
import useProductStore from '../../store/productStore';
import { EmptyState } from '../../components/SharedComponents';
import { useShallow } from 'zustand/shallow';

const SearchScreen = ({ route, navigation }) => {
    const initialQuery = route.params?.query || '';
    const [searchQuery, setSearchQuery] = useState(initialQuery);
    const { searchProducts, products } = useProductStore(useShallow(state => ({ searchProducts: state.searchProducts, products: state.products })));
    const [results, setResults] = useState([]);
    const [activeFilter, setActiveFilter] = useState('all');

    const filters = [
        { id: 'all', name: 'All' },
        { id: 'ethnic', name: 'Ethnic' },
        { id: 'casual', name: 'Casual' },
        { id: 'festwear', name: 'Fest Wear' },
    ];

    useEffect(() => {
        if (searchQuery.trim()) {
            const searchResults = searchProducts(searchQuery);
            applyFilter(searchResults, activeFilter);
        } else {
            applyFilter(products, activeFilter);
        }
    }, [searchQuery, activeFilter]);

    const applyFilter = (data, filter) => {
        if (filter === 'all') {
            setResults(data);
        } else {
            setResults(data.filter(p => p.category === filter));
        }
    };

    const handleProductPress = (product) => {
        navigation.navigate('ProductDetails', { productId: product.id });
    };

    return (
        <View style={styles.container}>
            {/* Search Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color={COLORS.white} />
                </TouchableOpacity>
                <View style={styles.searchInputWrapper}>
                    <Ionicons name="search" size={20} color={COLORS.textMuted} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search products..."
                        placeholderTextColor={COLORS.textMuted}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        autoFocus={!initialQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <Ionicons name="close-circle" size={20} color={COLORS.textMuted} />
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            {/* Filters */}
            <View style={styles.filtersContainer}>
                {filters.map((filter) => (
                    <TouchableOpacity
                        key={filter.id}
                        style={[
                            styles.filterChip,
                            activeFilter === filter.id && styles.filterChipActive,
                        ]}
                        onPress={() => setActiveFilter(filter.id)}
                    >
                        <Text style={[
                            styles.filterChipText,
                            activeFilter === filter.id && styles.filterChipTextActive,
                        ]}>
                            {filter.name}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Results */}
            <Text style={styles.resultCount}>{results.length} products found</Text>

            {results.length > 0 ? (
                <FlatList
                    data={results}
                    renderItem={({ item }) => (
                        <ProductCard product={item} onPress={handleProductPress} />
                    )}
                    keyExtractor={item => item.id}
                    numColumns={2}
                    contentContainerStyle={styles.productsGrid}
                    columnWrapperStyle={styles.productsRow}
                    showsVerticalScrollIndicator={false}
                />
            ) : (
                <EmptyState
                    icon="🔍"
                    title="No products found"
                    subtitle="Try adjusting your search or filters"
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 50,
        paddingHorizontal: SIZES.lg,
        paddingBottom: SIZES.md,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: COLORS.surface,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SIZES.md,
    },
    searchInputWrapper: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderRadius: SIZES.radiusLg,
        paddingHorizontal: SIZES.base,
        height: 44,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    searchInput: {
        flex: 1,
        color: COLORS.white,
        marginLeft: SIZES.sm,
        fontSize: SIZES.fontMd,
    },
    filtersContainer: {
        flexDirection: 'row',
        paddingHorizontal: SIZES.lg,
        marginBottom: SIZES.md,
    },
    filterChip: {
        paddingHorizontal: SIZES.base,
        paddingVertical: SIZES.sm,
        borderRadius: SIZES.radiusFull,
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginRight: SIZES.sm,
    },
    filterChipActive: {
        backgroundColor: 'rgba(139, 92, 246, 0.2)',
        borderColor: COLORS.primary,
    },
    filterChipText: {
        color: COLORS.textSecondary,
        fontSize: SIZES.fontSm,
        ...FONTS.medium,
    },
    filterChipTextActive: {
        color: COLORS.primary,
        ...FONTS.bold,
    },
    resultCount: {
        color: COLORS.textMuted,
        fontSize: SIZES.fontSm,
        paddingHorizontal: SIZES.lg,
        marginBottom: SIZES.md,
    },
    productsGrid: {
        paddingHorizontal: SIZES.lg,
        paddingBottom: SIZES.xxxl,
    },
    productsRow: {
        justifyContent: 'space-between',
    },
});

export default SearchScreen;
