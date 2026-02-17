import { create } from 'zustand';
import { MOCK_USERS } from '../data/mockData';

const useAdminStore = create((set, get) => ({
    users: [...MOCK_USERS],
    isLoading: false,
    error: null,

    fetchUsers: async () => {
        set({ isLoading: true });
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            set({ users: [...MOCK_USERS], isLoading: false });
        } catch (error) {
            set({ isLoading: false, error: error.message });
        }
    },

    toggleBlockUser: async (userId) => {
        set({ isLoading: true });
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            set(state => ({
                users: state.users.map(u =>
                    u.id === userId ? { ...u, blocked: !u.blocked } : u
                ),
                isLoading: false,
            }));
            return { success: true };
        } catch (error) {
            set({ isLoading: false, error: error.message });
            return { success: false };
        }
    },

    getUserStats: () => {
        const users = get().users;
        return {
            total: users.length,
            active: users.filter(u => !u.blocked).length,
            blocked: users.filter(u => u.blocked).length,
        };
    },
}));

export default useAdminStore;
