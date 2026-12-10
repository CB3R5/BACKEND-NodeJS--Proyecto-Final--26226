import { Router } from 'express';
import { getProducts, getProduct, postProduct, updateProductById, removeProductById } from '../controllers/productController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', getProducts);
router.get('/:id', getProduct);
router.post('/create', verifyToken, postProduct);
router.post('/', verifyToken, postProduct);
router.put('/:id', verifyToken, updateProductById);
router.patch('/:id', verifyToken, updateProductById);
router.delete('/:id', verifyToken, removeProductById);

export default router;
