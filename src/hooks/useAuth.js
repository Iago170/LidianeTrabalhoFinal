import { useSelector } from 'react-redux';

// Hook para verificar autenticação
export const useAuth = () => {
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    return { user, isAuthenticated };
};

// Hook para verificar se é admin
export const useIsAdmin = () => {
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    return isAuthenticated && user?.role === 'admin';
};
