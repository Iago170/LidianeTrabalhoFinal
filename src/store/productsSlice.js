import { createSlice } from '@reduxjs/toolkit';

// Carregar produtos do LocalStorage
const loadProducts = () => {
    try {
        const serializedState = localStorage.getItem('products');
        if (serializedState === null) return [];
        const parsed = JSON.parse(serializedState);
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(p => p && typeof p.id === 'string' && typeof p.name === 'string');
    } catch (err) {
        return [];
    }
};

// Salvar produtos no LocalStorage
const saveProducts = (products) => {
    try {
        const serializedState = JSON.stringify(products);
        localStorage.setItem('products', serializedState);
    } catch (err) {
        // Ignorar erros
    }
};

const initialState = {
    items: loadProducts(),
    searchTerm: ''
};

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        addProduct: (state, action) => {
            state.items.push({
                ...action.payload,
                id: crypto.randomUUID()
            });
            saveProducts(state.items);
        },
        updateProduct: (state, action) => {
            const index = state.items.findIndex(p => p.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
                saveProducts(state.items);
            }
        },
        deleteProduct: (state, action) => {
            state.items = state.items.filter(p => p.id !== action.payload);
            saveProducts(state.items);
        },
        setSearchTerm: (state, action) => {
            state.searchTerm = action.payload;
        }
    }
});

export const { addProduct, updateProduct, deleteProduct, setSearchTerm } = productsSlice.actions;
export default productsSlice.reducer;
