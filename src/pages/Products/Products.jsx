import { useState } from 'react';
import {
    Card,
    Table,
    Button,
    Input,
    Space,
    Popconfirm,
    message,
    Tag,
    Image,
    Typography
} from 'antd';
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    SearchOutlined,
    ShoppingOutlined
} from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { deleteProduct, setSearchTerm } from '../../store/productsSlice';
import { addToCart } from '../../store/cartSlice';
import { useIsAdmin } from '../../hooks/useAuth';
import ProductDrawer from '../../components/Products/ProductDrawer';
import { formatPrice } from '../../utils/helpers';
import './Products.css';

const { Title } = Typography;

const Products = () => {
    const dispatch = useDispatch();
    const isAdmin = useIsAdmin();
    const { items, searchTerm } = useSelector((state) => state.products);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);

    const filteredProducts = items.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleAdd = () => {
        setEditingProduct(null);
        setDrawerVisible(true);
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setDrawerVisible(true);
    };

    const handleDelete = (id) => {
        dispatch(deleteProduct(id));
        message.success('Produto excluído com sucesso');
    };

    const handleBuy = (product) => {
        dispatch(addToCart(product));
        message.success(`${product.name} adicionado ao carrinho!`);
    };

    const handleSearch = (value) => {
        dispatch(setSearchTerm(value));
    };

  const columns = [
    {
      title: 'Imagem',
      dataIndex: 'image',
      key: 'image',
      width: 100,
      render: (image, record) => (
        <Image
          src={image}
          alt={record.name}
          width={60}
          height={60}
          style={{ objectFit: 'contain' }}
        />
      )
    },
    {
      title: 'Nome',
      dataIndex: 'name',
      key: 'name',
      sorter: (a, b) => a.name.localeCompare(b.name)
    },
    {
      title: 'Categoria',
      dataIndex: 'category',
      key: 'category',
      render: (category) => <Tag color="blue">{category}</Tag>
    },
    {
      title: 'Preço',
      dataIndex: 'price',
      key: 'price',
      sorter: (a, b) => a.price - b.price,
      render: (price) => <strong>{formatPrice(price)}</strong>
    },
    {
      title: 'Estoque',
      dataIndex: 'stock',
      key: 'stock',
      sorter: (a, b) => a.stock - b.stock,
      render: (stock) => (
        <Tag color={stock > 10 ? 'green' : stock > 0 ? 'orange' : 'red'}>
          {stock} un.
        </Tag>
      )
    },
    {
      title: 'Ações',
      key: 'actions',
      width: 200,
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            icon={<ShoppingOutlined />}
            onClick={() => handleBuy(record)}
            disabled={record.stock === 0}
          >
            Comprar
          </Button>
          {isAdmin && (
            <>
              <Button
                icon={<EditOutlined />}
                onClick={() => handleEdit(record)}
              >
                Editar
              </Button>
              <Popconfirm
                title="Tem certeza que deseja excluir?"
                description="Esta ação não pode ser desfeita."
                onConfirm={() => handleDelete(record.id)}
                okText="Sim"
                cancelText="Não"
              >
                <Button danger icon={<DeleteOutlined />}>
                  Excluir
                </Button>
              </Popconfirm>
            </>
          )}
        </Space>
      )
    }
  ];    return (
        <div className="products-container">
            <Card>
                <div className="products-header">
                    <Title level={2}>
                        <ShoppingOutlined /> Gerenciamento de Produtos
                    </Title>

                    <Space className="products-actions">
                        <Input
                            placeholder="Buscar por nome..."
                            prefix={<SearchOutlined />}
                            value={searchTerm}
                            onChange={(e) => handleSearch(e.target.value)}
                            style={{ width: 300 }}
                            allowClear
                        />
                        {isAdmin && (
                            <Button
                                type="primary"
                                icon={<PlusOutlined />}
                                onClick={handleAdd}
                            >
                                Novo Produto
                            </Button>
                        )}
                    </Space>
                </div>

                <Table
                    columns={columns}
                    dataSource={filteredProducts}
                    rowKey="id"
                    pagination={{
                        pageSize: 10,
                        showTotal: (total) => `Total: ${total} produtos`,
                        showSizeChanger: true
                    }}
                    scroll={{ x: 1000 }}
                />
            </Card>

            <ProductDrawer
                visible={drawerVisible}
                onClose={() => setDrawerVisible(false)}
                product={editingProduct}
            />
        </div>
    );
};

export default Products;
