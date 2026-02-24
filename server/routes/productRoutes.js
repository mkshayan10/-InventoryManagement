const express = require('express');
const { getProducts, addProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
    .get(authMiddleware, getProducts)
    .post(authMiddleware, addProduct);

router.route('/:id')
    .put(authMiddleware, updateProduct)
    .delete(authMiddleware, deleteProduct);

module.exports = router;
