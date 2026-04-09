// deleteProduct.js
import Product from '../../models/Products.js';
import logger from '../../utils/logger.js';
import { NotFoundError } from '../../middleware/errorClasses.js';

const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      throw new NotFoundError('Product not found');
    }

    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    logger.error(`Error deleting product: ${error.message}`, {
      error: error.stack,
      requestParams: req.params
    });
    next(error);
  }
};

export default deleteProduct;