import { Drawer, Form, Input, InputNumber, Button, message, Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { addProduct, updateProduct } from '../../store/productsSlice';
import { useEffect, useState } from 'react';
import { sanitizeUrl } from '../../utils/helpers';

const ProductDrawer = ({ visible, onClose, product }) => {
    const [form] = Form.useForm();
    const dispatch = useDispatch();
    const [imageUrl, setImageUrl] = useState('');

    useEffect(() => {
        if (product) {
            form.setFieldsValue(product);
            setImageUrl(product.image);
        } else {
            form.resetFields();
            setImageUrl('');
        }
    }, [product, form]);

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            const productData = {
                ...values,
                image: imageUrl || 'https://via.placeholder.com/200',
                id: product?.id
            };

            if (product) {
                dispatch(updateProduct(productData));
                message.success('Produto atualizado com sucesso');
            } else {
                dispatch(addProduct(productData));
                message.success('Produto cadastrado com sucesso');
            }

            form.resetFields();
            setImageUrl('');
            onClose();
        } catch (error) {
            message.error('Preencha todos os campos obrigatórios');
        }
    };

    const handleImageChange = (e) => {
        setImageUrl(sanitizeUrl(e.target.value));
    };

    return (
        <Drawer
            title={product ? 'Editar Produto' : 'Novo Produto'}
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
                        {product ? 'Atualizar' : 'Cadastrar'}
                    </Button>
                </div>
            }
        >
            <Form
                form={form}
                layout="vertical"
                initialValues={{
                    stock: 0,
                    price: 0
                }}
            >
                <Form.Item
                    name="name"
                    label="Nome do Produto"
                    rules={[{ required: true, message: 'Nome é obrigatório' }]}
                >
                    <Input placeholder="Ex: Notebook Dell" />
                </Form.Item>

                <Form.Item
                    name="category"
                    label="Categoria"
                    rules={[{ required: true, message: 'Categoria é obrigatória' }]}
                >
                    <Input placeholder="Ex: Eletrônicos" />
                </Form.Item>

                <Form.Item
                    name="description"
                    label="Descrição"
                    rules={[{ required: true, message: 'Descrição é obrigatória' }]}
                >
                    <Input.TextArea rows={4} placeholder="Descrição detalhada do produto" />
                </Form.Item>

                <Form.Item
                    name="price"
                    label="Preço (R$)"
                    rules={[{ required: true, message: 'Preço é obrigatório' }]}
                >
                    <InputNumber
                        style={{ width: '100%' }}
                        min={0}
                        step={0.01}
                        precision={2}
                        placeholder="0.00"
                    />
                </Form.Item>

                <Form.Item
                    name="stock"
                    label="Estoque"
                    rules={[{ required: true, message: 'Estoque é obrigatório' }]}
                >
                    <InputNumber
                        style={{ width: '100%' }}
                        min={0}
                        placeholder="0"
                    />
                </Form.Item>

                <Form.Item
                    label="URL da Imagem"
                >
                    <Input
                        placeholder="https://exemplo.com/imagem.jpg"
                        value={imageUrl}
                        onChange={handleImageChange}
                        addonAfter={<UploadOutlined />}
                    />
                </Form.Item>

                {imageUrl && (
                    <Form.Item label="Prévia">
                        <img
                            src={imageUrl}
                            alt="Prévia"
                            style={{
                                width: '100%',
                                maxHeight: 200,
                                objectFit: 'contain',
                                border: '1px solid #d9d9d9',
                                borderRadius: 4,
                                padding: 8
                            }}
                            onError={(e) => {
                                e.target.src = 'https://via.placeholder.com/200';
                            }}
                        />
                    </Form.Item>
                )}
            </Form>
        </Drawer>
    );
};

export default ProductDrawer;
