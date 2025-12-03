import axios from 'axios';

const API_BASE_URL = 'https://fakestoreapi.com';

// Buscar produtos da Fake Store API
export const fetchProducts = async (limit = 5) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/products?limit=${limit}`);
        return response.data;
    } catch (error) {
        console.error('Erro ao buscar produtos:', error);
        throw error;
    }
};

// Buscar um produto específico
export const fetchProductById = async (id) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/products/${id}`);
        return response.data;
    } catch (error) {
        console.error('Erro ao buscar produto:', error);
        throw error;
    }
};
