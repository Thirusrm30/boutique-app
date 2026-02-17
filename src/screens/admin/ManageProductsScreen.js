import React, { useState } from 'react';
import {
    View, Text, StyleSheet, FlatList, Image, TouchableOpacity, Alert, TextInput, Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import { GradientButton } from '../../components/SharedComponents';
import useProductStore from '../../store/productStore';
import { useShallow } from 'zustand/shallow';

const ManageProductsScreen = ({ navigation }) => {
    const { products, deleteProduct, updateStock } = useProductStore(useShallow(state => ({ products: state.products, deleteProduct: state.deleteProduct, updateStock: state.updateStock })));
    const [stockModal, setStockModal] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [newStock, setNewStock] = useState('');

    const handleDelete = (product) => {
        Alert.alert('Delete Product', `Delete "${product.name}"?`, [
            { text: 'Cancel' },
            { text: 'Delete', style: 'destructive', onPress: () => deleteProduct(product.id) },
        ]);
    };

    const handleStockUpdate = async () => {
        if (!newStock || isNaN(newStock)) return;
        await updateStock(selectedProduct.id, parseInt(newStock));
        setStockModal(false);
        setSelectedProduct(null);
        setNewStock('');
        Alert.alert('Updated', 'Stock updated successfully');
    };

    const renderProduct = ({ item }) => (
        <View style={styles.productCard}>
            <Image source={{ uri: item.image }} style={styles.productImage} />
            <View style={styles.productInfo}>
                <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.productCategory}>{item.category}</Text>
                <Text style={styles.productPrice}>₹{item.price.toLocaleString()}</Text>
                <View style={styles.stockRow}>
                    <View style={[styles.stockDot, { backgroundColor: item.stock > 5 ? COLORS.success : item.stock > 0 ? COLORS.warning : COLORS.error }]} />
                    <Text style={styles.stockText}>Stock: {item.stock}</Text>
                </View>
            </View>
            <View style={styles.actions}>
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: 'rgba(59,130,246,0.1)' }]}
                    onPress={() => { setSelectedProduct(item); setNewStock(String(item.stock)); setStockModal(true); }}>
                    <Ionicons name="cube-outline" size={18} color="#3B82F6" />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: 'rgba(245,158,11,0.1)' }]}
                    onPress={() => navigation.navigate('EditProduct', { productId: item.id })}>
                    <Ionicons name="create-outline" size={18} color="#F59E0B" />
                </TouchableOpacity>
                <TouchableOpacity style={[styles.actionBtn, { backgroundColor: 'rgba(239,68,68,0.1)' }]}
                    onPress={() => handleDelete(item)}>
                    <Ionicons name="trash-outline" size={18} color="#EF4444" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.white} />
                </TouchableOpacity>
                <Text style={styles.title}>Manage Products</Text>
                <Text style={styles.count}>{products.length}</Text>
            </View>

            <FlatList data={products} renderItem={renderProduct} keyExtractor={item => item.id}
                contentContainerStyle={styles.list} showsVerticalScrollIndicator={false} />

            {/* Stock Update Modal */}
            <Modal visible={stockModal} transparent animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Update Stock</Text>
                        <Text style={styles.modalSubtitle}>{selectedProduct?.name}</Text>
                        <TextInput style={styles.modalInput} value={newStock} onChangeText={setNewStock}
                            keyboardType="numeric" placeholder="New stock quantity" placeholderTextColor={COLORS.textMuted} />
                        <View style={styles.modalActions}>
                            <TouchableOpacity style={styles.modalCancel} onPress={() => setStockModal(false)}>
                                <Text style={styles.modalCancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <GradientButton title="Update" onPress={handleStockUpdate} style={{ flex: 1 }} />
                        </View>
                    </View>
                </View>
            </Modal>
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
    productCard: { flexDirection: 'row', backgroundColor: COLORS.surface, borderRadius: SIZES.radiusLg, padding: SIZES.md, marginBottom: SIZES.md, borderWidth: 1, borderColor: COLORS.border },
    productImage: { width: 70, height: 70, borderRadius: SIZES.radiusMd },
    productInfo: { flex: 1, marginLeft: SIZES.md, justifyContent: 'center' },
    productName: { fontSize: SIZES.fontMd, color: COLORS.white, ...FONTS.semiBold },
    productCategory: { fontSize: SIZES.fontSm, color: COLORS.textMuted, marginTop: 2, textTransform: 'capitalize' },
    productPrice: { fontSize: SIZES.fontMd, color: COLORS.primary, ...FONTS.bold, marginTop: 2 },
    stockRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
    stockDot: { width: 6, height: 6, borderRadius: 3, marginRight: 4 },
    stockText: { fontSize: SIZES.fontXs, color: COLORS.textMuted },
    actions: { justifyContent: 'center' },
    actionBtn: { width: 36, height: 36, borderRadius: SIZES.radiusMd, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
    modalOverlay: { flex: 1, backgroundColor: COLORS.overlay, justifyContent: 'center', alignItems: 'center', padding: SIZES.xl },
    modalContent: { backgroundColor: COLORS.surface, borderRadius: SIZES.radiusXl, padding: SIZES.xl, width: '100%', borderWidth: 1, borderColor: COLORS.border },
    modalTitle: { fontSize: SIZES.fontXl, color: COLORS.white, ...FONTS.bold },
    modalSubtitle: { fontSize: SIZES.fontMd, color: COLORS.textMuted, marginTop: 4, marginBottom: SIZES.lg },
    modalInput: { backgroundColor: COLORS.surfaceLight, borderRadius: SIZES.radiusMd, padding: SIZES.base, color: COLORS.white, fontSize: SIZES.fontBase, borderWidth: 1, borderColor: COLORS.border, marginBottom: SIZES.lg },
    modalActions: { flexDirection: 'row' },
    modalCancel: { flex: 1, justifyContent: 'center', alignItems: 'center', marginRight: SIZES.md },
    modalCancelText: { color: COLORS.textMuted, fontSize: SIZES.fontBase, ...FONTS.medium },
});

export default ManageProductsScreen;
