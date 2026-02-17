import React from 'react';
import {
    View, Text, StyleSheet, FlatList, TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import ProductCard from '../../components/ProductCard';
import useProductStore from '../../store/productStore';
import { EmptyState } from '../../components/SharedComponents';

const CategoryProductsScreen = ({ route, navigation }) => {
    const { categoryId, categoryName } = route.params;
    const allProducts = useProductStore(state => state.products);
    const products = allProducts.filter(p => p.category === categoryId);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.white} />
                </TouchableOpacity>
                <Text style={styles.title}>{categoryName}</Text>
                <Text style={styles.count}>{products.length} items</Text>
            </View>
            {products.length > 0 ? (
                <FlatList
                    data={products}
                    renderItem={({ item }) => (
                        <ProductCard product={item} onPress={(p) => navigation.navigate('ProductDetails', { productId: p.id })} />
                    )}
                    keyExtractor={item => item.id}
                    numColumns={2}
                    contentContainerStyle={styles.grid}
                    columnWrapperStyle={styles.row}
                />
            ) : (
                <EmptyState icon="📦" title="No products" subtitle={`No products in ${categoryName} yet`} />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: { paddingTop: 50, paddingHorizontal: SIZES.lg, paddingBottom: SIZES.lg, flexDirection: 'row', alignItems: 'center' },
    backBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center', marginRight: SIZES.md },
    title: { flex: 1, fontSize: SIZES.fontXl, color: COLORS.white, ...FONTS.bold },
    count: { color: COLORS.textMuted, fontSize: SIZES.fontSm },
    grid: { paddingHorizontal: SIZES.lg, paddingBottom: SIZES.xxxl },
    row: { justifyContent: 'space-between' },
});

export default CategoryProductsScreen;
