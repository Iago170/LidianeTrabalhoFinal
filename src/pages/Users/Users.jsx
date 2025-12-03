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
    UserOutlined,
    CrownOutlined
} from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { deleteUser } from '../../store/usersSlice';
import UserDrawer from '../../components/Users/UserDrawer';
import './Users.css';

const { Title } = Typography;

const Users = () => {
    const dispatch = useDispatch();
    const users = useSelector((state) => state.users.items);
    const currentUser = useSelector((state) => state.auth.user);
    const [drawerVisible, setDrawerVisible] = useState(false);
    const [editingUser, setEditingUser] = useState(null);

    const handleAdd = () => {
        setEditingUser(null);
        setDrawerVisible(true);
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setDrawerVisible(true);
    };

    const handleDelete = (id) => {
        if (id === currentUser?.id) {
            message.error('Você não pode excluir seu próprio usuário');
            return;
        }
        dispatch(deleteUser(id));
        message.success('Usuário excluído com sucesso');
    };

    const columns = [
        {
            title: 'Foto',
            dataIndex: 'photo',
            key: 'photo',
            width: 80,
            render: (photo, record) => (
                <Avatar
                    src={photo}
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
            title: 'Função',
            dataIndex: 'role',
            key: 'role',
            render: (role) => (
                <Tag color={role === 'admin' ? 'gold' : 'blue'} icon={role === 'admin' ? <CrownOutlined /> : <UserOutlined />}>
                    {role === 'admin' ? 'Administrador' : 'Usuário'}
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
                        disabled={record.id === currentUser?.id}
                    >
                        <Button
                            danger
                            icon={<DeleteOutlined />}
                            disabled={record.id === currentUser?.id}
                        >
                            Excluir
                        </Button>
                    </Popconfirm>
                </Space>
            )
        }
    ];

    return (
        <div className="users-container">
            <Card>
                <div className="users-header">
                    <Title level={2}>
                        <UserOutlined /> Gerenciamento de Usuários
                    </Title>

                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={handleAdd}
                    >
                        Novo Usuário
                    </Button>
                </div>

                <Table
                    columns={columns}
                    dataSource={users}
                    rowKey="id"
                    pagination={{
                        pageSize: 10,
                        showTotal: (total) => `Total: ${total} usuários`,
                        showSizeChanger: true
                    }}
                    scroll={{ x: 800 }}
                />
            </Card>

            <UserDrawer
                visible={drawerVisible}
                onClose={() => setDrawerVisible(false)}
                user={editingUser}
            />
        </div>
    );
};

export default Users;
