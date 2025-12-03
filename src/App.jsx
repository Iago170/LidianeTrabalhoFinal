import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ConfigProvider, theme } from 'antd';
import { useSelector } from 'react-redux';
import ptBR from 'antd/locale/pt_BR';
import AppLayout from './components/Layout/Layout';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import Home from './pages/Home/Home';
import Products from './pages/Products/Products';
import Clients from './pages/Clients/Clients';
import Users from './pages/Users/Users';
import Profile from './pages/Profile/Profile';
import Login from './pages/Login/Login';
import './App.css';

function App() {
    const themeMode = useSelector((state) => state.theme.mode);

    return (
        <ConfigProvider
            locale={ptBR}
            theme={{
                algorithm: themeMode === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
                token: {
                    colorPrimary: '#1890ff',
                    borderRadius: 6,
                },
            }}
        >
            <div data-theme={themeMode}>
                <BrowserRouter>
                    <Routes>
                        <Route path="/login" element={<Login />} />
                        <Route
                            path="/*"
                            element={
                                <AppLayout>
                                    <Routes>
                                        <Route path="/" element={<Home />} />
                                        <Route path="/products" element={<Products />} />
                                        <Route
                                            path="/clients"
                                            element={
                                                <ProtectedRoute>
                                                    <Clients />
                                                </ProtectedRoute>
                                            }
                                        />
                                        <Route
                                            path="/users"
                                            element={
                                                <ProtectedRoute requireAdmin>
                                                    <Users />
                                                </ProtectedRoute>
                                            }
                                        />
                                        <Route
                                            path="/profile"
                                            element={
                                                <ProtectedRoute>
                                                    <Profile />
                                                </ProtectedRoute>
                                            }
                                        />
                                    </Routes>
                                </AppLayout>
                            }
                        />
                    </Routes>
                </BrowserRouter>
            </div>
        </ConfigProvider>
    );
}

export default App;
