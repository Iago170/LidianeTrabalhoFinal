import { Layout as AntLayout, Menu, Badge, Avatar, Dropdown, Space, Switch } from 'antd';
import {
    HomeOutlined,
    ShoppingOutlined,
    UserOutlined,
    ShoppingCartOutlined,
    LogoutOutlined,
    LoginOutlined,
    TeamOutlined,
    SunOutlined,
    MoonOutlined
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import { toggleTheme } from '../../store/themeSlice';
import { useState } from 'react';
import CartDrawer from '../Cart/CartDrawer';
import './Layout.css';

const { Header, Content, Footer } = AntLayout;

const AppLayout = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useDispatch();
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const cartItems = useSelector((state) => state.cart.items);
    const theme = useSelector((state) => state.theme.mode);
    const [cartVisible, setCartVisible] = useState(false);

    const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const handleThemeToggle = () => {
        dispatch(toggleTheme());
    };

    const userMenuItems = [
        {
            key: 'profile',
            icon: <UserOutlined />,
            label: 'Meu Perfil',
            onClick: () => navigate('/profile')
        },
        {
            key: 'logout',
            icon: <LogoutOutlined />,
            label: 'Sair',
            onClick: handleLogout
        }
    ];

  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: 'Início',
      onClick: () => navigate('/')
    },
    {
      key: '/products',
      icon: <ShoppingOutlined />,
      label: 'Produtos',
      onClick: () => navigate('/products')
    }
  ];    // Adicionar menu de Clients se estiver autenticado
  if (isAuthenticated) {
    menuItems.push({
      key: '/clients',
      icon: <TeamOutlined />,
      label: 'Clientes',
      onClick: () => navigate('/clients')
    });
  }    // Adicionar menu de Users se for admin
  if (isAuthenticated && user?.role === 'admin') {
    menuItems.push({
      key: '/users',
      icon: <UserOutlined />,
      label: 'Usuários',
      onClick: () => navigate('/users')
    });
  }    return (
        <AntLayout className="app-layout">
            <Header className="app-header">
                <div className="logo" onClick={() => navigate('/')}>
                    <ShoppingOutlined style={{ fontSize: '24px', marginRight: '8px' }} />
                    <span>Online Shop</span>
                </div>

                <Menu
                    theme={theme === 'dark' ? 'dark' : 'light'}
                    mode="horizontal"
                    selectedKeys={[location.pathname]}
                    items={menuItems}
                    className="menu"
                />

                <div className="header-actions">
                    <Space size="middle">
                        <Switch
                            checked={theme === 'dark'}
                            onChange={handleThemeToggle}
                            checkedChildren={<MoonOutlined />}
                            unCheckedChildren={<SunOutlined />}
                        />

                        <Badge count={cartItemCount} showZero>
                            <ShoppingCartOutlined
                                className="cart-icon"
                                onClick={() => setCartVisible(true)}
                            />
                        </Badge>

                        {isAuthenticated ? (
                            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
                                <Space className="user-info">
                                    <Avatar src={user?.photo} icon={<UserOutlined />} />
                                    <span className="user-name">{user?.name}</span>
                                </Space>
                            </Dropdown>
                        ) : (
                            <LoginOutlined
                                className="login-icon"
                                onClick={() => navigate('/login')}
                            />
                        )}
                    </Space>
                </div>
            </Header>

            <Content className="app-content">
                {children}
            </Content>

            <Footer className="app-footer">
                Online Shop ©{new Date().getFullYear()} - Loja Virtual Completa
            </Footer>

            <CartDrawer
                visible={cartVisible}
                onClose={() => setCartVisible(false)}
            />
        </AntLayout>
    );
};

export default AppLayout;
