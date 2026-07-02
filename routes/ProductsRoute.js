// crie rotas dos produtos com o authenticateToken para proteger as rotas
const express = require('express');
const router = express.Router();
const productController = require('../controllers/ProductController');
const authenticateToken = require('../middlewares/auth');

// Rota para criar um novo produto (protegida)
router.post('/products', authenticateToken, productController.createProduct);

// Rota para listar todos os produtos (protegida)
router.get('/products', authenticateToken, productController.listProducts);

// Rota para obter detalhes de um produto específico (protegida)
router.get('/products/:id', authenticateToken, productController.getProductById);

// Rota para atualizar um produto existente (protegida)
router.put('/products/:id', authenticateToken, productController.updateProduct);

// Rota para deletar um produto (protegida)
router.delete('/products/:id', authenticateToken, productController.deleteProduct);

module.exports = router;