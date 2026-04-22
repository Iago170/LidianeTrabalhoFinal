import { Drawer, Form, Input, Button, message, Switch } from 'antd';
import { useDispatch } from 'react-redux';
import { addClient, updateClient } from '../../store/clientsSlice';
import { useEffect, useState } from 'react';
import { validateEmail, sanitizeUrl } from '../../utils/helpers';

const ClientDrawer = ({ visible, onClose, client }) => {
    const [form] = Form.useForm();
    const dispatch = useDispatch();
    const [avatarUrl, setAvatarUrl] = useState('');

    useEffect(() => {
        if (client) {
            form.setFieldsValue(client);
            setAvatarUrl(client.avatar);
        } else {
            form.resetFields();
            form.setFieldsValue({ active: true });
            setAvatarUrl('');
        }
    }, [client, form]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            const clientData = {
                ...values,
                avatar: avatarUrl || `https://api.dicebear.com/7.x/avataaars/svg?seed=${values.name}`,
                id: client?.id
            };

            if (client) {
                dispatch(updateClient(clientData));
                message.success('Cliente atualizado com sucesso');
            } else {
                dispatch(addClient(clientData));
                message.success('Cliente cadastrado com sucesso');
            }

            form.resetFields();
            setAvatarUrl('');
            onClose();
        } catch (error) {
            message.error('Preencha todos os campos obrigatórios');
        }
    };

    const handleAvatarChange = (e) => {
        setAvatarUrl(sanitizeUrl(e.target.value));
    };

    return (
        <Drawer
            title={client ? 'Editar Cliente' : 'Novo Cliente'}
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
                        {client ? 'Atualizar' : 'Cadastrar'}
                    </Button>
                </div>
            }
        >
            <Form
                form={form}
                layout="vertical"
                initialValues={{
                    active: true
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
                    name="phone"
                    label="Telefone"
                    rules={[
                        { required: true, message: 'Telefone é obrigatório' },
                        { pattern: /^\(?\d{2}\)?[\s\-]?\d{4,5}[\s\-]?\d{4}$/, message: 'Telefone inválido. Use o formato (11) 98765-4321' }
                    ]}
                >
                    <Input placeholder="(11) 98765-4321" />
                </Form.Item>

                <Form.Item
                    name="cpf"
                    label="CPF"
                    rules={[
                        { required: true, message: 'CPF é obrigatório' },
                        { pattern: /^\d{3}\.\d{3}\.\d{3}-\d{2}$|^\d{11}$/, message: 'CPF inválido' }
                    ]}
                >
                    <Input placeholder="123.456.789-00" />
                </Form.Item>

                <Form.Item
                    name="address"
                    label="Endereço"
                >
                    <Input.TextArea rows={3} placeholder="Rua, Número, Bairro, Cidade" />
                </Form.Item>

                <Form.Item
                    label="URL do Avatar"
                >
                    <Input
                        placeholder="https://exemplo.com/avatar.jpg"
                        value={avatarUrl}
                        onChange={handleAvatarChange}
                    />
                </Form.Item>

                {avatarUrl && (
                    <Form.Item label="Prévia">
                        <img
                            src={avatarUrl}
                            alt="Prévia do Avatar"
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

                <Form.Item
                    name="active"
                    label="Status"
                    valuePropName="checked"
                >
                    <Switch checkedChildren="Ativo" unCheckedChildren="Inativo" />
                </Form.Item>
            </Form>
        </Drawer>
    );
};

export default ClientDrawer;
