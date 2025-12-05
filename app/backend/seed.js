// app/backend/seed.js

const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./soft_ecommerce.db');

const PRODUCTS_TO_CREATE = [
    { 
        name: "Placa de Video Gigabyte Radeon RX 7800 XT 16GB Gaming OC", 
        price: 3999.99,
        description: "Marca: Gigabyte | Modelo: GV-R78XTGAMING-OC-16GD | GPU: Radeon™ RX 7800 XT | Clock (Boost): 2565 MHz | Clock (Game): 2254 MHz | Processadores de fluxo: 3840 | Clock de memória: 19,5 Gbps | Memória: 16 GB GDDR6 | Interface de memória: 256 bits | Interface: PCI-E 4.0 | Resolução Máxima: 7680x4320 | Visualização Multipla: 4 | DirectX: 12 Ultimate | OpenGL: 4.6 | Entradas: 2 x DP 2.1, 2 x HDMI 2.1 | Conectores: 2 x 8 pinos | Dimensões: 302 x 130 x 56 mm", 
        images: "https://via.placeholder.com/600x400/007bff/FFFFFF?text=RX+7800+XT+Frontal|https://via.placeholder.com/600x400/4682B4/FFFFFF?text=RX+7800+XT+Lateral|https://via.placeholder.com/600x400/0056b3/FFFFFF?text=RX+7800+XT+Detalhe"
    },
    { 
        name: "Placa de Video Gigabyte Radeon RX 7600 8GB Gaming OC", 
        price: 1399.99,
        description: "Marca: Gigabyte | Modelo: GV-R76GAMING OC-8GD | GPU: Radeon™ RX 7600 | Clock (Boost): 2755 MHz | Clock (Game): 2355 MHz | Processadores de fluxo: 2048 | Clock de memória: 18 Gbps | Memória: 8GB GDDR6 | Interface de memória: 128 bits | Interface: PCI-E 4.0 | Resolução Máxima: 7680x4320 | Visualização Multipla: 4 | DirectX: 12 Ultimate | OpenGL: 4.6 | Entradas: 2 x DP 1.4a, 2 x HDMI 2.1a | Conectores: 1 x 8 pinos | Dimensões: 282 x 115 x 50 mm",
        images: "https://via.placeholder.com/600x400/28a745/FFFFFF?text=RX+7600+Frontal|https://via.placeholder.com/600x400/6f42c1/FFFFFF?text=RX+7600+Lateral|https://via.placeholder.com/600x400/80bd9e/FFFFFF?text=RX+7600+Detalhe"
    },
    { 
        name: "Placa de Video Gigabyte GeForce RTX 4070 Windforce OC", 
        price: 3799.99,
        description: "Marca: Gigabyte | Modelo: GV-N4070WF3OC-12GD | GPU: GeForce RTX™ 4070 | Clock: 2490 MHz | Núcleos CUDA: 5888 | Clock de memória: 21 Gbps | Memória: 12 GB GDDR6X | Interface de memória: 192 bits | Interface: PCI-E 4.0 | Resolução Máxima: 7680x4320 | Visualização Multipla: 4 | DirectX: 12 Ultimate | OpenGL: 4.6 | Entradas: 3 x DP 1.4a, 1 x HDMI 2.1a | Conectores: 1 x 8 pinos | Dimensões: 261 x 126 x 50 mm",
        images: "https://via.placeholder.com/600x400/ffc107/343a40?text=RTX+4070+Frontal|https://via.placeholder.com/600x400/fd7e14/FFFFFF?text=RTX+4070+Lateral|https://via.placeholder.com/600x400/dc3545/FFFFFF?text=RTX+4070+Detalhe"
    },
    { 
        name: "Placa de Video PNY GeForce RTX 4070 Super 12GB XLR8 Gaming Verto OC", 
        price: 3899.99,
        description: "Marca: PNY | Modelo: VCG4070S12TFXXPB1-O | Núcleos: 7168 | Clock: 1980 MHz | Boost: 2505 MHz | Velocidade da memória: 21 Gbps | Memória: 12GB GDDR6X | Interface de memória: 192-bit | Largura de banda da memória: 504 Gbps | TDP: 220 W | Saídas: 3 x DisplayPort 1.4, 1 x HDMI 2.1 | Conector: 1 x 16 pinos | Interface: PCI-Express 4.0 x16 | Dimensões: 14.96\" x 7.48\" x 2.56\"", 
        images: "https://via.placeholder.com/600x400/8c52ff/FFFFFF?text=PNY+4070+Super+Frontal|https://via.placeholder.com/600x400/5d3fd3/FFFFFF?text=PNY+4070+Super+Lateral|https://via.placeholder.com/600x400/7a52ff/FFFFFF?text=PNY+4070+Super+Detalhe"
    },
    { 
        name: "Placa de Video Gigabyte GeForce RTX 4060 Ti 8GB Gaming OC", 
        price: 3299.99,
        description: "Marca: Gigabyte | Modelo: GV-N406TGAMING-OC-8GD | GPU: GeForce RTX™ 4060 Ti (8GB) | Clock: 2580 MHz | Núcleos CUDA: 4352 | Clock de memória: 18 Gbps | Memória: 8 GB GDDR6 | Interface de memória: 128 bits | Interface: PCI-E 4.0 | Resolução Máxima: 7680x4320 | Visualização Multipla: 4 | DirectX: 12 Ultimate | OpenGL: 4.6 | Entradas: 2 x DP 1.4a, 2 x HDMI 2.1a | Conectores: 1 x 8 Pinos | Dimensões: 281 x 117 x 53 mm",
        images: "https://via.placeholder.com/600x400/0d6efd/FFFFFF?text=RTX+4060+Ti+Frontal|https://via.placeholder.com/600x400/17a2b8/FFFFFF?text=RTX+4060+Ti+Lateral|https://via.placeholder.com/600x400/003c9c/FFFFFF?text=RTX+4060+Ti+Detalhe"
    },
    { 
        name: "Placa de Video Gigabyte GeForce RTX 3060 Ti 8GB Gaming OC", 
        price: 2259.99,
        description: "Marca: Gigabyte | Modelo: GV-N306TXGAMING OC-8GD | GPU: GeForce RTX™ 3060 Ti | Clock: 1755 MHz | Núcleos CUDA: 4864 | Clock de memória: 19000 MHz | Memória: 8 GB GDDR6X | Interface de memória: 256 bits | Largura de banda da memória: 608 GB/s | Interface: PCI-E 4.0 | Resolução Máxima: 7680x4320 | Visualização Multipla: 4 | DirectX: 12 Ultimate | OpenGL: 4.6 | Entradas: 2 x DP 1.4a, 2 x HDMI 2.1 | Conectores: 2 x 8 Pinos | Dimensões: 286 x 115 x 51 mm",
        images: "https://via.placeholder.com/600x400/6610f2/FFFFFF?text=RTX+3060+Ti+Frontal|https://via.placeholder.com/600x400/404a5e/FFFFFF?text=RTX+3060+Ti+Lateral|https://via.placeholder.com/600x400/957dad/FFFFFF?text=RTX+3060+Ti+Detalhe"
    }
];

db.serialize(() => {
    // 1. Limpar a tabela existente
    db.run("DELETE FROM products");
    
    // 2. Reiniciar o contador de IDs
    db.run("UPDATE sqlite_sequence SET seq = 0 WHERE name = 'products'");

    // 3. Inserir os 6 produtos (AGORA COM 4 CAMPOS)
    const stmt = db.prepare("INSERT INTO products (name, description, price, images) VALUES (?, ?, ?, ?)");
    PRODUCTS_TO_CREATE.forEach(product => {
        stmt.run(product.name, product.description, product.price, product.images);
    });
    
    stmt.finalize((err) => {
        if (err) return console.error("Erro ao finalizar a inserção:", err.message);
        console.log(`✅ ${PRODUCTS_TO_CREATE.length} produtos de alta performance inseridos com sucesso.`);
    });
    
    db.close(() => {
        console.log("Conexão com o banco de dados fechada.");
    });
});