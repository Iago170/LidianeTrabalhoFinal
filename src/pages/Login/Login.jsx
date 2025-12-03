import { Form, Input, Button, Card, Typography, message } from 'antd';
import { UserOutlined, LockOutlined, ShoppingOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../store/authSlice';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import './Login.css';

const { Title, Text, Link } = Typography;

const Login = () => {
    const [form] = Form.useForm();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const users = useSelector((state) => state.users.items);
    const { isAuthenticated } = useSelector((state) => state.auth);

    useEffect(() => {
        if (isAuthenticated) {
            navigate('/');
        }
    }, [isAuthenticated, navigate]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();

            const user = users.find(
                u => u.email === values.email && u.password === values.password
            );

            if (user) {
                dispatch(login(user));
                message.success(`Bem-vindo, ${user.name}!`);
                navigate('/');
            } else {
                message.error('Email ou senha inválidos');
            }
        } catch (error) {
            message.error('Preencha todos os campos');
        }
    };

    return (
        <div className="login-container">
            <Card className="login-card">
                <div className="login-header">
                    <ShoppingOutlined className="login-icon" />
                    <Title level={2}>Online Shop</Title>
                    <Text type="secondary">Faça login para continuar</Text>
                </div>

                <Form
                    form={form}
                    layout="vertical"
                    onFinish={handleSubmit}
                >
                    <Form.Item
                        name="email"
                        rules={[
                            { required: true, message: 'Email é obrigatório' },
                            { type: 'email', message: 'Email inválido' }
                        ]}
                    >
                        <Input
                            prefix={<UserOutlined />}
                            placeholder="Email"
                            size="large"
                        />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        rules={[{ required: true, message: 'Senha é obrigatória' }]}
                    >
                        <Input.Password
                            prefix={<LockOutlined />}
                            placeholder="Senha"
                            size="large"
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button type="primary" htmlType="submit" block size="large">
                            Entrar
                        </Button>
                    </Form.Item>
                </Form>

                <div className="login-footer">
                    <Text type="secondary">Credenciais padrão:</Text>
                    <Text code>Email: admin@loja.com</Text>
                    <Text code>Senha: admin123</Text>
                </div>
            </Card>
        </div>
    );
};

export default Login;
