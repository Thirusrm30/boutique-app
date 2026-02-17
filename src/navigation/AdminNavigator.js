import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AdminDashboard from '../screens/admin/AdminDashboard';
import AddProductScreen from '../screens/admin/AddProductScreen';
import ManageProductsScreen from '../screens/admin/ManageProductsScreen';
import EditProductScreen from '../screens/admin/EditProductScreen';
import ManageUsersScreen from '../screens/admin/ManageUsersScreen';

const Stack = createNativeStackNavigator();

const AdminNavigator = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
        <Stack.Screen name="AddProduct" component={AddProductScreen} />
        <Stack.Screen name="ManageProducts" component={ManageProductsScreen} />
        <Stack.Screen name="EditProduct" component={EditProductScreen} />
        <Stack.Screen name="ManageUsers" component={ManageUsersScreen} />
    </Stack.Navigator>
);

export default AdminNavigator;
