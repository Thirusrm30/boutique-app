import { create } from 'zustand';
import { MOCK_USERS } from '../data/mockData';

// In production, replace with Firebase Auth calls
const useAuthStore = create((set, get) => ({
    user: null,
    userProfile: null,
    isLoading: false,
    isAdmin: false,
    error: null,

    setUser: (user) => set({ user }),
    setLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error }),

    login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
            // Mock login - in production use Firebase Auth
            await new Promise(resolve => setTimeout(resolve, 1000));

            if (email === 'admin@boutique.com' && password === 'admin123') {
                const adminUser = {
                    uid: 'admin1',
                    email: 'admin@boutique.com',
                    displayName: 'Admin',
                };
                set({
                    user: adminUser,
                    userProfile: { ...adminUser, role: 'admin', blocked: false },
                    isAdmin: true,
                    isLoading: false,
                });
                return { success: true, isAdmin: true };
            }

            const mockUser = MOCK_USERS.find(u => u.email === email);
            if (mockUser) {
                if (mockUser.blocked) {
                    set({ isLoading: false, error: 'Your account has been blocked. Contact support.' });
                    return { success: false };
                }
                set({
                    user: { uid: mockUser.id, email: mockUser.email, displayName: mockUser.displayName },
                    userProfile: { ...mockUser, role: 'user' },
                    isAdmin: false,
                    isLoading: false,
                });
                return { success: true, isAdmin: false };
            }

            // Allow any email/password for demo
            const newUser = {
                uid: 'demo_' + Date.now(),
                email,
                displayName: email.split('@')[0],
            };
            set({
                user: newUser,
                userProfile: { ...newUser, role: 'user', blocked: false, phone: '', address: '', createdAt: new Date().toISOString() },
                isAdmin: false,
                isLoading: false,
            });
            return { success: true, isAdmin: false };
        } catch (error) {
            set({ isLoading: false, error: error.message });
            return { success: false };
        }
    },

    register: async (email, password, displayName) => {
        set({ isLoading: true, error: null });
        try {
            await new Promise(resolve => setTimeout(resolve, 1000));

            const newUser = {
                uid: 'user_' + Date.now(),
                email,
                displayName,
            };
            set({
                user: newUser,
                userProfile: {
                    ...newUser,
                    role: 'user',
                    blocked: false,
                    phone: '',
                    address: '',
                    createdAt: new Date().toISOString(),
                },
                isAdmin: false,
                isLoading: false,
            });
            return { success: true };
        } catch (error) {
            set({ isLoading: false, error: error.message });
            return { success: false };
        }
    },

    updateProfile: async (updates) => {
        set({ isLoading: true });
        try {
            await new Promise(resolve => setTimeout(resolve, 500));
            const currentProfile = get().userProfile;
            set({
                userProfile: { ...currentProfile, ...updates },
                user: { ...get().user, displayName: updates.displayName || get().user.displayName },
                isLoading: false,
            });
            return { success: true };
        } catch (error) {
            set({ isLoading: false, error: error.message });
            return { success: false };
        }
    },

    logout: async () => {
        set({
            user: null,
            userProfile: null,
            isAdmin: false,
            isLoading: false,
            error: null,
        });
    },

    clearError: () => set({ error: null }),
}));

export default useAuthStore;
