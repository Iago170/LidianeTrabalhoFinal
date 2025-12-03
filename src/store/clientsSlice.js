import { createSlice } from '@reduxjs/toolkit';

// Carregar clientes do LocalStorage
const loadClients = () => {
    try {
        const serializedState = localStorage.getItem('clients');
        if (serializedState === null) {
            return [];
        }
        return JSON.parse(serializedState);
    } catch (err) {
        return [];
    }
};

// Salvar clientes no LocalStorage
const saveClients = (clients) => {
    try {
        const serializedState = JSON.stringify(clients);
        localStorage.setItem('clients', serializedState);
    } catch (err) {
        // Ignorar erros
    }
};

const initialState = {
    items: loadClients()
};

const clientsSlice = createSlice({
    name: 'clients',
    initialState,
    reducers: {
        addClient: (state, action) => {
            state.items.push({
                ...action.payload,
                id: Date.now().toString()
            });
            saveClients(state.items);
        },
        updateClient: (state, action) => {
            const index = state.items.findIndex(c => c.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
                saveClients(state.items);
            }
        },
        deleteClient: (state, action) => {
            state.items = state.items.filter(c => c.id !== action.payload);
            saveClients(state.items);
        }
    }
});

export const { addClient, updateClient, deleteClient } = clientsSlice.actions;
export default clientsSlice.reducer;
