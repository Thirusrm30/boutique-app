import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import useAuthStore from '../store/authStore';
import { useShallow } from 'zustand/shallow';
import AuthNavigator from './AuthNavigator';
import UserNavigator from './UserNavigator';
import AdminNavigator from './AdminNavigator';

const AppNavigator = () => {
    const { user, isAdmin } = useAuthStore(useShallow(state => ({ user: state.user, isAdmin: state.isAdmin })));

    return (
        <NavigationContainer>
            {!user ? (
                <AuthNavigator />
            ) : isAdmin ? (
                <AdminNavigator />
            ) : (
                <UserNavigator />
            )}
        </NavigationContainer>
    );
};

export default AppNavigator;
