import { Drawer, Form, Input, Button, message, Select } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { addUser, updateUser } from '../../store/usersSlice';
import { useEffect, useState } from 'react';
import { validateEmail, sanitizeUrl, hashPassword } from '../../utils/helpers';

const { Option } = Select;

const UserDrawer = ({ visible, onClose, user }) => {
    const [form] = Form.useForm();
    const dispatch = useDispatch();
    const users = useSelector((state) => state.users.items);
    const [photoUrl, setPhotoUrl] = useState('');

    useEffect(() => {
        if (user) {
            form.setFieldsValue(user);
            setPhotoUrl(user.photo);
        } else {
            form.resetFields();
            form.setFieldsValue({ role: 'user' });
            setPhotoUrl('');
        }
    }, [user, form]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();

            const emailExists = users.some(
                u => u.email === values.email && u.id !== user?.id
            );

            if (emailExists) {
                message.error('Email já está em uso');
                return;
            }

            const userData = {
                ...values,
                photo: photoUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${values.name}`,
                id: user?.id
            };

            if (values.password) {
                userData.password = await hashPassword(values.password);
            } else if (user) {
                userData.password = user.password;
            }

            if (user) {
                dispatch(updateUser(userData));
                message.success('Usuário atualizado com sucesso');
            } else {
                dispatch(addUser(userData));
                message.success('Usuário cadastrado com sucesso');
            }

            form.resetFields();
            setPhotoUrl('');
            onClose();
        } catch (error) {
            message.error('Preencha todos os campos obrigatórios');
        }
    };

    const handlePhotoChange = (e) => {
        setPhotoUrl(sanitizeUrl(e.target.value));
    };

    return (
        <Drawer
            title={user ? 'Editar Usuário' : 'Novo Usuário'}
            placement="right"
            onClose={onClose}
            open={visible}
            width={400}
            footer={
                <div style={{ textAlign: 'right' }}>
                    <Button onClick={onClose} style={{ marginRight: 8 }}>
                        Cancelar
                    </Button>
                    <Button type="primary" onClick={handleSubmit}>
                        {user ? 'Atualizar' : 'Cadastrar'}
                    </Button>
                </div>
            }
        >
            <Form
                form={form}
                layout="vertical"
                initialValues={{
                    role: 'user'
                }}
            >
                <Form.Item
                    name="name"
                    label="Nome Completo"
                    rules={[
                        { required: true, message: 'Nome é obrigatório' },
                        { min: 3, message: 'Nome deve ter no mínimo 3 caracteres' }
                    ]}
                >
                    <Input placeholder="Ex: João da Silva" />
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
                    <Input placeholder="exemplo@email.com" type="email" />
                </Form.Item>

                <Form.Item
                    name="password"
                    label="Senha"
                    rules={[
                        {
                            validator: (_, value) => {
                                if (!value && user) return Promise.resolve();
                                if (!value) return Promise.reject(new Error('Senha é obrigatória'));
                                if (value.length < 8) return Promise.reject(new Error('Mínimo 8 caracteres'));
                                if (!/[A-Z]/.test(value)) return Promise.reject(new Error('Precisa de letra maiúscula'));
                                if (!/[0-9]/.test(value)) return Promise.reject(new Error('Precisa de número'));
                                if (!/[^A-Za-z0-9]/.test(value)) return Promise.reject(new Error('Precisa de caractere especial'));
                                return Promise.resolve();
                            }
                        }
                    ]}
                >
                    <Input.Password placeholder={user ? 'Deixe em branco para manter' : 'Digite a senha'} />
                </Form.Item>

                <Form.Item
                    name="role"
                    label="Função"
                    rules={[{ required: true, message: 'Função é obrigatória' }]}
                >
                    <Select>
                        <Option value="user">Usuário</Option>
                        <Option value="admin">Administrador</Option>
                    </Select>
                </Form.Item>

                <Form.Item
                    label="URL da Foto"
                >
                    <Input
                        placeholder="https://exemplo.com/foto.jpg"
                        value={photoUrl}
                        onChange={handlePhotoChange}
                    />
                </Form.Item>

                {photoUrl && (
                    <Form.Item label="Prévia">
                        <img
                            src={photoUrl}
                            alt="Prévia da Foto"
                            style={{
                                width: 100,
                                height: 100,
                                borderRadius: '50%',
                                objectFit: 'cover',
                                border: '2px solid #d9d9d9'
                            }}
                            onError={(e) => {
                                e.target.src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=default';
                            }}
                        />
                    </Form.Item>
                )}
            </Form>
        </Drawer>
    );
};

export default UserDrawer;
