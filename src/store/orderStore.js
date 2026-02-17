import { create } from 'zustand';
import { MOCK_ORDERS } from '../data/mockData';

const useOrderStore = create((set, get) => ({
    orders: MOCK_ORDERS,
    isLoading: false,
    error: null,

    fetchOrders: async (userId) => {
        set({ isLoading: true });
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            const userOrders = MOCK_ORDERS.filter(o => o.userId === userId);
            set({ orders: userOrders, isLoading: false });
        } catch (error) {
            set({ isLoading: false, error: error.message });
        }
    },

    placeOrder: async (orderData) => {
        set({ isLoading: true });
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));
            const newOrder = {
                ...orderData,
                id: 'o' + Date.now(),
                status: 'processing',
                createdAt: new Date().toISOString(),
                deliveredAt: null,
            };
            set(state => ({
                orders: [newOrder, ...state.orders],
                isLoading: false,
            }));
            return { success: true, orderId: newOrder.id };
        } catch (error) {
            set({ isLoading: false, error: error.message });
            return { success: false };
        }
    },

    getOrderById: (orderId) => {
        return get().orders.find(o => o.id === orderId);
    },

    getStatusColor: (status) => {
        switch (status) {
            case 'processing': return '#F59E0B';
            case 'shipped': return '#3B82F6';
            case 'delivered': return '#10B981';
            case 'cancelled': return '#EF4444';
            default: return '#A0A0C0';
        }
    },
}));

export default useOrderStore;
