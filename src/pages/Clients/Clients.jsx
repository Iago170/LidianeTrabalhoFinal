import { useState } from 'react';
import {
    Card,
    Table,
    Button,
    Space,
    Popconfirm,
    message,
    Tag,
    Typography,
    Avatar
} from 'antd';
import {
    PlusOutlined,
    EditOutlined,
    DeleteOutlined,
    TeamOutlined,
    UserOutlined
} from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { deleteClient } from '../../store/clientsSlice';
import ClientDrawer from '../../components/Clients/ClientDrawer';
import './Clients.css';

const { Title } = Typography;

const Clients = () => {
    const dispatch = useDispatch();
    const clients = useSelector((state) => state.clients.items);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [editingClient, setEditingClient] = useState(null);

    const handleAdd = () => {
        setEditingClient(null);
        setDrawerVisible(true);
    };

    const handleEdit = (client) => {
        setEditingClient(client);
        setDrawerVisible(true);
    };

    const handleDelete = (id) => {
        dispatch(deleteClient(id));
        message.success('Cliente excluído com sucesso');
    };

    const columns = [
        {
            title: 'Avatar',
            dataIndex: 'avatar',
            key: 'avatar',
            width: 80,
            render: (avatar, record) => (
                <Avatar
                    src={avatar}
                    icon={<UserOutlined />}
                    size={50}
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
            title: 'Email',
            dataIndex: 'email',
            key: 'email'
        },
        {
            title: 'Telefone',
            dataIndex: 'phone',
            key: 'phone'
        },
        {
            title: 'CPF',
            dataIndex: 'cpf',
            key: 'cpf'
        },
        {
            title: 'Status',
            dataIndex: 'active',
            key: 'active',
            render: (active) => (
                <Tag color={active ? 'green' : 'red'}>
                    {active ? 'Ativo' : 'Inativo'}
                </Tag>
            )
        },
        {
            title: 'Ações',
            key: 'actions',
            width: 180,
            render: (_, record) => (
                <Space>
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
                </Space>
            )
        }
    ];

    return (
        <div className="clients-container">
            <Card>
                <div className="clients-header">
                    <Title level={2}>
                        <TeamOutlined /> Gerenciamento de Clientes
                    </Title>

                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={handleAdd}
                    >
                        Novo Cliente
                    </Button>
                </div>

                <Table
                    columns={columns}
                    dataSource={clients}
                    rowKey="id"
                    pagination={{
                        pageSize: 10,
                        showTotal: (total) => `Total: ${total} clientes`,
                        showSizeChanger: true
                    }}
                    scroll={{ x: 1000 }}
                />
            </Card>

            <ClientDrawer
                visible={drawerVisible}
                onClose={() => setDrawerVisible(false)}
                client={editingClient}
            />
        </div>
    );
};

export default Clients;
