import { createSlice } from '@reduxjs/toolkit';

// Carregar carrinho do LocalStorage
const loadCart = () => {
    try {
        const serializedState = localStorage.getItem('cart');
        if (serializedState === null) return [];
        const parsed = JSON.parse(serializedState);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(item => item && typeof item.id === 'string' && typeof item.quantity === 'number');
    } catch (err) {
        return [];
    }
};

// Salvar carrinho no LocalStorage
const saveCart = (cart) => {
    try {
        const serializedState = JSON.stringify(cart);
        localStorage.setItem('cart', serializedState);
    } catch (err) {
        // Ignorar erros
    }
};

const initialState = {
    items: loadCart()
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const existingItem = state.items.find(item => item.id === action.payload.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ ...action.payload, quantity: 1 });
            }
            saveCart(state.items);
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter(item => item.id !== action.payload);
            saveCart(state.items);
        },
        updateQuantity: (state, action) => {
            const item = state.items.find(item => item.id === action.payload.id);
            if (item) {
                item.quantity = action.payload.quantity;
                saveCart(state.items);
            }
        },
        clearCart: (state) => {
            state.items = [];
            saveCart(state.items);
        }
    }
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
