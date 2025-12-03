/**
 * Dados de exemplo para popular a aplicação
 * Use este arquivo para adicionar dados iniciais ao LocalStorage
 */

export const seedProducts = [
    {
        id: '1',
        name: 'Notebook Dell Inspiron',
        category: 'Eletrônicos',
        description: 'Notebook Dell Inspiron 15, Intel Core i5, 8GB RAM, 256GB SSD',
        price: 2999.90,
        stock: 15,
        image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400'
    },
    {
        id: '2',
        name: 'Mouse Gamer RGB',
        category: 'Periféricos',
        description: 'Mouse Gamer RGB com 7 botões programáveis e DPI ajustável',
        price: 149.90,
        stock: 50,
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400'
    },
    {
        id: '3',
        name: 'Teclado Mecânico',
        category: 'Periféricos',
        description: 'Teclado Mecânico RGB, Switch Blue, ABNT2',
        price: 399.90,
        stock: 30,
        image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400'
    },
    {
        id: '4',
        name: 'Monitor LED 24"',
        category: 'Monitores',
        description: 'Monitor LED 24 polegadas, Full HD, 75Hz',
        price: 799.90,
        stock: 20,
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400'
    },
    {
        id: '5',
        name: 'Headset Gamer',
        category: 'Áudio',
        description: 'Headset Gamer 7.1 Surround, RGB, Microfone Removível',
        price: 249.90,
        stock: 40,
        image: 'https://images.unsplash.com/photo-1599669454699-248893623440?w=400'
    }
];

export const seedClients = [
    {
        id: '1',
        name: 'João Silva',
        email: 'joao.silva@email.com',
        phone: '(11) 98765-4321',
        cpf: '123.456.789-00',
        address: 'Rua das Flores, 123 - São Paulo, SP',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Joao',
        active: true
    },
    {
        id: '2',
        name: 'Maria Santos',
        email: 'maria.santos@email.com',
        phone: '(21) 99876-5432',
        cpf: '987.654.321-00',
        address: 'Av. Paulista, 456 - São Paulo, SP',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
        active: true
    },
    {
        id: '3',
        name: 'Pedro Oliveira',
        email: 'pedro.oliveira@email.com',
        phone: '(31) 97654-3210',
        cpf: '456.789.123-00',
        address: 'Rua do Comércio, 789 - Belo Horizonte, MG',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Pedro',
        active: true
    }
];

export const seedUsers = [
    {
        id: '1',
        name: 'Admin',
        email: 'admin@loja.com',
        password: 'admin123',
        role: 'admin',
        photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
    },
    {
        id: '2',
        name: 'Usuario Teste',
        email: 'usuario@loja.com',
        password: 'user123',
        role: 'user',
        photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Usuario'
    }
];

/**
 * Função para popular o LocalStorage com dados de exemplo
 */
export const seedDatabase = () => {
    // Verifica se já existe dados
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify(seedProducts));
    }

    if (!localStorage.getItem('clients')) {
        localStorage.setItem('clients', JSON.stringify(seedClients));
    }

    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify(seedUsers));
    }

    console.log('✅ Dados de exemplo carregados com sucesso!');
};

/**
 * Função para limpar todos os dados
 */
export const clearDatabase = () => {
    localStorage.removeItem('products');
    localStorage.removeItem('clients');
    localStorage.removeItem('users');
    localStorage.removeItem('cart');
    localStorage.removeItem('authState');
    localStorage.removeItem('theme');

    console.log('🗑️ Todos os dados foram removidos!');
};

/**
 * Função para resetar para dados padrão
 */
export const resetDatabase = () => {
    clearDatabase();
    seedDatabase();

    console.log('🔄 Banco de dados resetado para o padrão!');
};
