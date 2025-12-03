import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import productsReducer from './productsSlice';
import clientsReducer from './clientsSlice';
import cartReducer from './cartSlice';
import usersReducer from './usersSlice';
import themeReducer from './themeSlice';

export const store = configureStore({
    reducer: {
        auth: authReducer,
        products: productsReducer,
        clients: clientsReducer,
        cart: cartReducer,
        users: usersReducer,
        theme: themeReducer
    }
});
