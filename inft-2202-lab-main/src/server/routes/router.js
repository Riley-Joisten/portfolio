import { Router } from 'express';
import contentRoutes from './content.js';
import animalRoutes from './products.js';

const router = Router();

router.use('/', contentRoutes);
router.use('/api/products', animalRoutes);
router.use('/api', animalRoutes);

export default router;
