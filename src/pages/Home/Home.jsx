import { useEffect, useState } from 'react';
import { Card, Row, Col, Button, Typography, Spin, message, Rate } from 'antd';
import { ShoppingCartOutlined } from '@ant-design/icons';
import { fetchProducts } from '../../api/fakeStoreApi';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/cartSlice';
import { formatPrice } from '../../utils/helpers';
import './Home.css';

const { Title, Text } = Typography;
const { Meta } = Card;

const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const dispatch = useDispatch();

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);
            const data = await fetchProducts(5);
            setProducts(data);
        } catch (error) {
            message.error('Erro ao carregar produtos');
        } finally {
            setLoading(false);
        }
    };

    const handleBuy = (product) => {
        dispatch(addToCart(product));
        message.success(`${product.title} adicionado ao carrinho!`);
    };

    if (loading) {
        return (
            <div className="loading-container">
                <Spin size="large" />
                <Text>Carregando produtos...</Text>
            </div>
        );
    }

    return (
        <div className="home-container">
      <div className="home-header">
        <Title level={2}>
          <ShoppingCartOutlined /> Lista de Produtos
        </Title>
        <Text type="secondary">
          Produtos selecionados da Fake Store API
        </Text>
      </div>            <Row gutter={[16, 16]}>
                {products.map((product) => (
                    <Col xs={24} sm={12} md={8} lg={6} xl={4} key={product.id}>
                        <Card
                            hoverable
                            className="product-card"
                            cover={
                                <div className="product-image-container">
                                    <img
                                        alt={product.title}
                                        src={product.image}
                                        className="product-image"
                                    />
                                </div>
                            }
                            actions={[
                                <Button
                                    type="primary"
                                    icon={<ShoppingCartOutlined />}
                                    onClick={() => handleBuy(product)}
                                    block
                                >
                                    Comprar
                                </Button>
                            ]}
                        >
                            <Meta
                                title={
                                    <div className="product-title" title={product.title}>
                                        {product.title}
                                    </div>
                                }
                                description={
                                    <div className="product-info">
                                        <Rate disabled defaultValue={product.rating?.rate || 4} style={{ fontSize: 14 }} />
                                        <Text type="secondary" className="rating-count">
                                            ({product.rating?.count || 0})
                                        </Text>
                                        <Title level={4} className="product-price">
                                            {formatPrice(product.price)}
                                        </Title>
                                    </div>
                                }
                            />
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default Home;
