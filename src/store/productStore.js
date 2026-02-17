import { create } from 'zustand';
import { MOCK_PRODUCTS, MOCK_CATEGORIES, MOCK_BANNERS } from '../data/mockData';

const useProductStore = create((set, get) => ({
    products: MOCK_PRODUCTS,
    categories: MOCK_CATEGORIES,
    banners: MOCK_BANNERS,
    featuredProducts: MOCK_PRODUCTS.filter(p => p.featured),
    searchResults: [],
    selectedCategory: null,
    isLoading: false,
    error: null,

    fetchProducts: async () => {
        set({ isLoading: true });
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            set({
                products: MOCK_PRODUCTS,
                featuredProducts: MOCK_PRODUCTS.filter(p => p.featured),
                isLoading: false,
            });
        } catch (error) {
            set({ isLoading: false, error: error.message });
        }
    },

    getProductById: (id) => {
        return get().products.find(p => p.id === id);
    },

    getProductsByCategory: (category) => {
        return get().products.filter(p => p.category === category);
    },

    searchProducts: (query) => {
        const lowerQuery = query.toLowerCase();
        const results = get().products.filter(p =>
            p.name.toLowerCase().includes(lowerQuery) ||
            p.description.toLowerCase().includes(lowerQuery) ||
            p.category.toLowerCase().includes(lowerQuery)
        );
        set({ searchResults: results });
        return results;
    },

    setSelectedCategory: (category) => set({ selectedCategory: category }),

    // Admin functions
    addProduct: async (product) => {
        set({ isLoading: true });
        try {
            await new Promise(resolve => setTimeout(resolve, 800));
            const newProduct = {
                ...product,
                id: 'p' + Date.now(),
                rating: 0,
                reviews: 0,
                createdAt: new Date().toISOString(),
            };
            set(state => ({
                products: [...state.products, newProduct],
                featuredProducts: newProduct.featured
                    ? [...state.featuredProducts, newProduct]
                    : state.featuredProducts,
                isLoading: false,
            }));
            return { success: true };
        } catch (error) {
            set({ isLoading: false, error: error.message });
            return { success: false };
        }
    },

    updateProduct: async (id, updates) => {
        set({ isLoading: true });
        try {
            await new Promise(resolve => setTimeout(resolve, 800));
            set(state => ({
                products: state.products.map(p => p.id === id ? { ...p, ...updates } : p),
                featuredProducts: state.products
                    .map(p => p.id === id ? { ...p, ...updates } : p)
                    .filter(p => p.featured),
                isLoading: false,
            }));
            return { success: true };
        } catch (error) {
            set({ isLoading: false, error: error.message });
            return { success: false };
        }
    },

    deleteProduct: async (id) => {
        set({ isLoading: true });
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            set(state => ({
                products: state.products.filter(p => p.id !== id),
                featuredProducts: state.featuredProducts.filter(p => p.id !== id),
                isLoading: false,
            }));
            return { success: true };
        } catch (error) {
            set({ isLoading: false, error: error.message });
            return { success: false };
        }
    },

    updateStock: async (id, newStock) => {
        return get().updateProduct(id, { stock: newStock });
    },
}));

export default useProductStore;
