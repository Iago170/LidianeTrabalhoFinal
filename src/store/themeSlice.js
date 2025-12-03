import { createSlice } from '@reduxjs/toolkit';

// Carregar tema do LocalStorage
const loadTheme = () => {
    try {
        const theme = localStorage.getItem('theme');
        return theme || 'light';
    } catch (err) {
        return 'light';
    }
};

// Salvar tema no LocalStorage
const saveTheme = (theme) => {
    try {
        localStorage.setItem('theme', theme);
    } catch (err) {
        // Ignorar erros
    }
};

const initialState = {
    mode: loadTheme()
};

const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.mode = state.mode === 'light' ? 'dark' : 'light';
            saveTheme(state.mode);
        },
        setTheme: (state, action) => {
            state.mode = action.payload;
            saveTheme(state.mode);
        }
    }
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
