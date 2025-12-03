import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { message } from 'antd';
import { useEffect, useState } from 'react';

const ProtectedRoute = ({ children, requireAdmin = false }) => {
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const [hasShownMessage, setHasShownMessage] = useState(false);

    useEffect(() => {
        if (!isAuthenticated && !hasShownMessage) {
            message.warning('Você precisa estar logado para acessar esta página');
            setHasShownMessage(true);
        } else if (requireAdmin && isAuthenticated && user?.role !== 'admin' && !hasShownMessage) {
            message.error('Acesso negado. Apenas administradores podem acessar esta página');
            setHasShownMessage(true);
        }
    }, [isAuthenticated, requireAdmin, user, hasShownMessage]);

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (requireAdmin && user?.role !== 'admin') {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
