import express from 'express';
import createProduct from '../controllers/products/create.js';
import retrieveProduct from '../controllers/products/retrieve.js';
import updateProduct from '../controllers/products/update.js';
import deleteProduct from '../controllers/products/delete.js';
import search from '../controllers/products/search.js';

const router = express.Router();

router.post('/', createProduct);
router.get('/', search.handle);
router.get('/:id', retrieveProduct);
router.put('/:id', updateProduct);
router.delete('/:id', deleteProduct);

export default router;