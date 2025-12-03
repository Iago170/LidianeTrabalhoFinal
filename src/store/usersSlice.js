import { createSlice } from '@reduxjs/toolkit';

// Carregar usuários do LocalStorage
const loadUsers = () => {
    try {
        const serializedState = localStorage.getItem('users');
        if (serializedState === null) {
            // Usuário admin padrão
            return [
                {
                    id: '1',
                    name: 'Admin',
                    email: 'admin@loja.com',
                    password: 'admin123',
                    role: 'admin',
                    photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
                }
            ];
        }
        return JSON.parse(serializedState);
    } catch (err) {
        return [
            {
                id: '1',
                name: 'Admin',
                email: 'admin@loja.com',
                password: 'admin123',
                role: 'admin',
                photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
            }
        ];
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
                id: Date.now().toString(),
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
