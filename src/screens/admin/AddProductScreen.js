import React, { useState } from 'react';
import {
    View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, Alert, Switch,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, FONTS } from '../../constants/theme';
import { GradientButton } from '../../components/SharedComponents';
import useProductStore from '../../store/productStore';
import { useShallow } from 'zustand/shallow';

const AddProductScreen = ({ navigation }) => {
    const addProduct = useProductStore(state => state.addProduct);
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [originalPrice, setOriginalPrice] = useState('');
    const [category, setCategory] = useState('ethnic');
    const [description, setDescription] = useState('');
    const [stock, setStock] = useState('');
    const [featured, setFeatured] = useState(false);
    const [imageUrl, setImageUrl] = useState('');

    const categories = [
        { id: 'ethnic', name: 'Ethnic' },
        { id: 'casual', name: 'Casual' },
        { id: 'festwear', name: 'Fest Wear' },
    ];

    const handleAdd = async () => {
        if (!name || !price || !category || !stock) {
            Alert.alert('Error', 'Please fill in required fields');
            return;
        }
        const product = {
            name, price: parseFloat(price),
            originalPrice: originalPrice ? parseFloat(originalPrice) : parseFloat(price),
            category, description,
            stock: parseInt(stock), featured,
            image: imageUrl || 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400',
            images: [imageUrl || 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400'],
            sizes: ['S', 'M', 'L', 'XL'], colors: ['Default'],
        };
        const result = await addProduct(product);
        if (result.success) {
            Alert.alert('Success', 'Product added!', [{ text: 'OK', onPress: () => navigation.goBack() }]);
        }
    };

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.white} />
                </TouchableOpacity>
                <Text style={styles.title}>Add Product</Text>
            </View>

            <View style={styles.form}>
                <Text style={styles.label}>Product Name *</Text>
                <TextInput style={styles.input} value={name} onChangeText={setName} placeholder="e.g. Silk Saree" placeholderTextColor={COLORS.textMuted} />

                <Text style={styles.label}>Image URL</Text>
                <TextInput style={styles.input} value={imageUrl} onChangeText={setImageUrl} placeholder="https://..." placeholderTextColor={COLORS.textMuted} />

                <View style={styles.row}>
                    <View style={[styles.halfField, { marginRight: SIZES.md }]}>
                        <Text style={styles.label}>Price (₹) *</Text>
                        <TextInput style={styles.input} value={price} onChangeText={setPrice} keyboardType="numeric" placeholder="0" placeholderTextColor={COLORS.textMuted} />
                    </View>
                    <View style={styles.halfField}>
                        <Text style={styles.label}>Original Price (₹)</Text>
                        <TextInput style={styles.input} value={originalPrice} onChangeText={setOriginalPrice} keyboardType="numeric" placeholder="0" placeholderTextColor={COLORS.textMuted} />
                    </View>
                </View>

                <Text style={styles.label}>Category *</Text>
                <View style={styles.categoryRow}>
                    {categories.map(c => (
                        <TouchableOpacity key={c.id} style={[styles.catChip, category === c.id && styles.catChipActive]}
                            onPress={() => setCategory(c.id)}>
                            <Text style={[styles.catText, category === c.id && styles.catTextActive]}>{c.name}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <Text style={styles.label}>Stock *</Text>
                <TextInput style={styles.input} value={stock} onChangeText={setStock} keyboardType="numeric" placeholder="0" placeholderTextColor={COLORS.textMuted} />

                <Text style={styles.label}>Description</Text>
                <TextInput style={[styles.input, styles.textArea]} value={description} onChangeText={setDescription} multiline placeholder="Product description..." placeholderTextColor={COLORS.textMuted} />

                <View style={styles.switchRow}>
                    <Text style={styles.switchLabel}>Featured Product</Text>
                    <Switch value={featured} onValueChange={setFeatured} trackColor={{ false: COLORS.border, true: COLORS.primaryLight }} thumbColor={COLORS.white} />
                </View>

                <GradientButton title="Add Product" onPress={handleAdd} style={{ marginTop: SIZES.lg }} />
            </View>
            <View style={{ height: 40 }} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    header: { paddingTop: 50, paddingHorizontal: SIZES.lg, paddingBottom: SIZES.md, flexDirection: 'row', alignItems: 'center' },
    backBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: COLORS.surface, justifyContent: 'center', alignItems: 'center', marginRight: SIZES.md },
    title: { fontSize: SIZES.fontXl, color: COLORS.white, ...FONTS.bold },
    form: { paddingHorizontal: SIZES.lg },
    label: { color: COLORS.textSecondary, fontSize: SIZES.fontSm, marginBottom: 6, marginTop: SIZES.md, ...FONTS.medium },
    input: { backgroundColor: COLORS.surface, borderRadius: SIZES.radiusMd, padding: SIZES.base, color: COLORS.white, fontSize: SIZES.fontBase, borderWidth: 1, borderColor: COLORS.border },
    textArea: { height: 100, textAlignVertical: 'top' },
    row: { flexDirection: 'row' },
    halfField: { flex: 1 },
    categoryRow: { flexDirection: 'row', justifyContent: 'flex-start' },
    catChip: { paddingHorizontal: SIZES.lg, paddingVertical: SIZES.sm, borderRadius: SIZES.radiusFull, backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border, marginRight: SIZES.sm },
    catChipActive: { backgroundColor: 'rgba(139,92,246,0.2)', borderColor: COLORS.primary },
    catText: { color: COLORS.textSecondary, fontSize: SIZES.fontSm, ...FONTS.medium },
    catTextActive: { color: COLORS.primary, ...FONTS.bold },
    switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: SIZES.lg, backgroundColor: COLORS.surface, padding: SIZES.base, borderRadius: SIZES.radiusMd, borderWidth: 1, borderColor: COLORS.border },
    switchLabel: { color: COLORS.white, fontSize: SIZES.fontBase, ...FONTS.medium },
});

export default AddProductScreen;
