import { Card, Row, Col, Avatar, Typography, Descriptions, Button, Form, Input, message, Divider } from 'antd';
import { UserOutlined, EditOutlined, SaveOutlined } from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { updateProfile } from '../../store/authSlice';
import { updateUser } from '../../store/usersSlice';
import { useState } from 'react';
import { validateEmail } from '../../utils/helpers';
import './Profile.css';

const { Title, Text } = Typography;

const Profile = () => {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.user);
    const cartItems = useSelector((state) => state.cart.items);
    const [isEditing, setIsEditing] = useState(false);
    const [form] = Form.useForm();

    const handleEdit = () => {
        form.setFieldsValue({
            name: user.name,
            email: user.email,
            photo: user.photo
        });
        setIsEditing(true);
    };

    const handleSave = async () => {
        try {
            const values = await form.validateFields();

            const updatedUser = {
                ...user,
                ...values
            };

            dispatch(updateProfile(updatedUser));
            dispatch(updateUser(updatedUser));
            message.success('Perfil atualizado com sucesso');
            setIsEditing(false);
        } catch (error) {
            message.error('Preencha todos os campos corretamente');
        }
    };

    const handleCancel = () => {
        setIsEditing(false);
        form.resetFields();
    };

    // Calcular histórico de compras fictício
    const purchaseHistory = cartItems.length > 0 ? [
        { id: 1, date: '2024-11-15', total: 299.90, items: 3 },
        { id: 2, date: '2024-10-28', total: 159.50, items: 2 },
        { id: 3, date: '2024-10-10', total: 89.90, items: 1 }
    ] : [];

    return (
        <div className="profile-container">
            <Row gutter={[24, 24]}>
                <Col xs={24} lg={8}>
                    <Card className="profile-card">
                        <div className="profile-avatar-section">
                            <Avatar
                                src={user?.photo}
                                icon={<UserOutlined />}
                                size={120}
                            />
                            <Title level={3} style={{ marginTop: 16, marginBottom: 0 }}>
                                {user?.name}
                            </Title>
                            <Text type="secondary">{user?.email}</Text>
                            <Text type="secondary" style={{ display: 'block', marginTop: 8 }}>
                                {user?.role === 'admin' ? 'Administrador' : 'Usuário'}
                            </Text>
                        </div>
                    </Card>
                </Col>

                <Col xs={24} lg={16}>
                    <Card
                        title="Informações do Perfil"
                        extra={
                            !isEditing && (
                                <Button icon={<EditOutlined />} onClick={handleEdit}>
                                    Editar
                                </Button>
                            )
                        }
                    >
                        {!isEditing ? (
                            <Descriptions column={1} bordered>
                                <Descriptions.Item label="Nome">{user?.name}</Descriptions.Item>
                                <Descriptions.Item label="Email">{user?.email}</Descriptions.Item>
                                <Descriptions.Item label="Função">
                                    {user?.role === 'admin' ? 'Administrador' : 'Usuário'}
                                </Descriptions.Item>
                            </Descriptions>
                        ) : (
                            <Form form={form} layout="vertical">
                                <Form.Item
                                    name="name"
                                    label="Nome"
                                    rules={[
                                        { required: true, message: 'Nome é obrigatório' },
                                        { min: 3, message: 'Nome deve ter no mínimo 3 caracteres' }
                                    ]}
                                >
                                    <Input />
                                </Form.Item>

                                <Form.Item
                                    name="email"
                                    label="Email"
                                    rules={[
                                        { required: true, message: 'Email é obrigatório' },
                                        {
                                            validator: (_, value) => {
                                                if (!value || validateEmail(value)) {
                                                    return Promise.resolve();
                                                }
                                                return Promise.reject(new Error('Email inválido'));
                                            }
                                        }
                                    ]}
                                >
                                    <Input />
                                </Form.Item>

                                <Form.Item
                                    name="photo"
                                    label="URL da Foto"
                                >
                                    <Input placeholder="https://exemplo.com/foto.jpg" />
                                </Form.Item>

                                <Form.Item>
                                    <Button
                                        type="primary"
                                        icon={<SaveOutlined />}
                                        onClick={handleSave}
                                        style={{ marginRight: 8 }}
                                    >
                                        Salvar
                                    </Button>
                                    <Button onClick={handleCancel}>
                                        Cancelar
                                    </Button>
                                </Form.Item>
                            </Form>
                        )}
                    </Card>

                    <Card
                        title="Histórico de Compras"
                        style={{ marginTop: 24 }}
                    >
                        {purchaseHistory.length > 0 ? (
                            purchaseHistory.map((purchase) => (
                                <div key={purchase.id} className="purchase-item">
                                    <div>
                                        <Text strong>Pedido #{purchase.id}</Text>
                                        <Text type="secondary" style={{ display: 'block' }}>
                                            Data: {purchase.date}
                                        </Text>
                                        <Text type="secondary" style={{ display: 'block' }}>
                                            {purchase.items} {purchase.items === 1 ? 'item' : 'itens'}
                                        </Text>
                                    </div>
                                    <Title level={5} style={{ margin: 0 }}>
                                        R$ {purchase.total.toFixed(2)}
                                    </Title>
                                </div>
                            ))
                        ) : (
                            <Text type="secondary">Nenhuma compra realizada ainda</Text>
                        )}
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default Profile;
