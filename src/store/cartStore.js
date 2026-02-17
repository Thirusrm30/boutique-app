import { create } from 'zustand';

const useCartStore = create((set, get) => ({
    items: [],
    isLoading: false,

    addToCart: (product, quantity = 1, selectedSize = null, selectedColor = null) => {
        const existingItem = get().items.find(
            item => item.productId === product.id &&
                item.selectedSize === selectedSize &&
                item.selectedColor === selectedColor
        );

        if (existingItem) {
            set(state => ({
                items: state.items.map(item =>
                    item.id === existingItem.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                ),
            }));
        } else {
            const cartItem = {
                id: 'cart_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
                productId: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity,
                selectedSize,
                selectedColor,
                stock: product.stock,
            };
            set(state => ({ items: [...state.items, cartItem] }));
        }
    },

    removeFromCart: (cartItemId) => {
        set(state => ({
            items: state.items.filter(item => item.id !== cartItemId),
        }));
    },

    updateQuantity: (cartItemId, quantity) => {
        if (quantity <= 0) {
            get().removeFromCart(cartItemId);
            return;
        }
        set(state => ({
            items: state.items.map(item =>
                item.id === cartItemId ? { ...item, quantity } : item
            ),
        }));
    },

    getTotal: () => {
        return get().items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },

    getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
    },

    clearCart: () => set({ items: [] }),
}));

export default useCartStore;
