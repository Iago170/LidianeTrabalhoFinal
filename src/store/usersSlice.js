import { createSlice } from '@reduxjs/toolkit';

const DEFAULT_ADMIN = {
    id: '1',
    name: 'Admin',
    email: 'admin@loja.com',
    // SHA-256 of "admin123"
    password: '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9',
    role: 'admin',
    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
};

const loadUsers = () => {
    try {
        const serializedState = localStorage.getItem('users');
        if (serializedState === null) return [DEFAULT_ADMIN];
        const parsed = JSON.parse(serializedState);
        if (!Array.isArray(parsed)) return [DEFAULT_ADMIN];
        return parsed.filter(u => u && typeof u.id === 'string' && typeof u.email === 'string' && typeof u.role === 'string');
    } catch (err) {
        return [DEFAULT_ADMIN];
    }
};

// Salvar usuários no LocalStorage
const saveUsers = (users) => {
    try {
        const serializedState = JSON.stringify(users);
        localStorage.setItem('users', serializedState);
    } catch (err) {
        // Ignorar erros
    }
};

const initialState = {
    items: loadUsers()
};

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        addUser: (state, action) => {
            state.items.push({
                ...action.payload,
                id: crypto.randomUUID(),
                role: action.payload.role || 'user',
                photo: action.payload.photo || `https://api.dicebear.com/7.x/avataaars/svg?seed=${action.payload.name}`
            });
            saveUsers(state.items);
        },
        updateUser: (state, action) => {
            const index = state.items.findIndex(u => u.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
                saveUsers(state.items);
            }
        },
        deleteUser: (state, action) => {
            state.items = state.items.filter(u => u.id !== action.payload);
            saveUsers(state.items);
        }
    }
});

export const { addUser, updateUser, deleteUser } = usersSlice.actions;
export default usersSlice.reducer;
