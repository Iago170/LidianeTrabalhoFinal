import { createSlice } from '@reduxjs/toolkit';

// Carregar estado inicial do LocalStorage
const loadState = () => {
    try {
        const serializedState = localStorage.getItem('authState');
        if (serializedState === null) {
            return {
                user: null,
                isAuthenticated: false,
            };
        }
        return JSON.parse(serializedState);
    } catch (err) {
        return {
            user: null,
            isAuthenticated: false,
        };
    }
};

// Salvar estado no LocalStorage
const saveState = (state) => {
    try {
        const serializedState = JSON.stringify(state);
        localStorage.setItem('authState', serializedState);
    } catch (err) {
        // Ignorar erros de gravação
    }
};

const initialState = loadState();

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        login: (state, action) => {
            // Strip password before storing in state/LocalStorage
            const { password: _pw, ...safeUser } = action.payload;
            state.user = safeUser;
            state.isAuthenticated = true;
            saveState(state);
        },
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            saveState(state);
        },
        updateProfile: (state, action) => {
            if (state.user) {
                state.user = { ...state.user, ...action.payload };
                saveState(state);
            }
        }
    }
});

export const { login, logout, updateProfile } = authSlice.actions;
export default authSlice.reducer;
