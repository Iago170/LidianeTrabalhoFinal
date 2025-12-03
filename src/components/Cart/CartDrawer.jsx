import { Drawer, List, Button, InputNumber, Empty, Typography, Space, message, Divider } from 'antd';
import { DeleteOutlined, ShoppingCartOutlined } from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity, clearCart } from '../../store/cartSlice';
import { formatPrice } from '../../utils/helpers';
import './CartDrawer.css';

const { Title, Text } = Typography;

const CartDrawer = ({ visible, onClose }) => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);

    const handleQuantityChange = (id, quantity) => {
        if (quantity > 0) {
            dispatch(updateQuantity({ id, quantity }));
        }
    };

    const handleRemove = (id) => {
        dispatch(removeFromCart(id));
        message.success('Item removido do carrinho');
    };

    const handleClearCart = () => {
        dispatch(clearCart());
        message.info('Carrinho limpo');
    };

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            message.warning('Carrinho vazio');
            return;
        }
        message.success('Compra finalizada com sucesso! 🎉');
        dispatch(clearCart());
        onClose();
    };

    const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <Drawer
            title={
                <Space>
                    <ShoppingCartOutlined />
                    <span>Carrinho de Compras</span>
                </Space>
            }
            placement="right"
            onClose={onClose}
            open={visible}
            width={400}
            footer={
                cartItems.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <Text strong>Total:</Text>
                            <Title level={4} style={{ margin: 0 }}>
                                {formatPrice(total)}
                            </Title>
                        </div>
                        <Divider style={{ margin: '12px 0' }} />
                        <Space direction="vertical" style={{ width: '100%' }} size="small">
                            <Button
                                type="primary"
                                block
                                size="large"
                                onClick={handleCheckout}
                            >
                                Finalizar Compra
                            </Button>
                            <Button
                                block
                                onClick={handleClearCart}
                            >
                                Limpar Carrinho
                            </Button>
                        </Space>
                    </div>
                )
            }
        >
            {cartItems.length === 0 ? (
                <Empty
                    description="Seu carrinho está vazio"
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
            ) : (
                <List
                    dataSource={cartItems}
                    renderItem={(item) => (
                        <List.Item
                            className="cart-item"
                            actions={[
                                <Button
                                    type="text"
                                    danger
                                    icon={<DeleteOutlined />}
                                    onClick={() => handleRemove(item.id)}
                                />
                            ]}
                        >
                            <List.Item.Meta
                                avatar={
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="cart-item-image"
                                    />
                                }
                                title={
                                    <Text ellipsis className="cart-item-title">
                                        {item.title}
                                    </Text>
                                }
                                description={
                                    <Space direction="vertical" size="small">
                                        <Text strong>{formatPrice(item.price)}</Text>
                                        <InputNumber
                                            min={1}
                                            max={99}
                                            value={item.quantity}
                                            onChange={(value) => handleQuantityChange(item.id, value)}
                                            size="small"
                                        />
                                        <Text type="secondary">
                                            Subtotal: {formatPrice(item.price * item.quantity)}
                                        </Text>
                                    </Space>
                                }
                            />
                        </List.Item>
                    )}
                />
            )}
        </Drawer>
    );
};

export default CartDrawer;
