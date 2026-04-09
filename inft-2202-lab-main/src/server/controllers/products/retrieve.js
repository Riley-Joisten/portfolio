// retrieveProduct.js
import Product from '../../models/Products.js';
import { NotFoundError } from '../../middleware/errorClasses.js';

export const retrieveProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (id) {
      const product = await Product.findById(id);
      if (!product) {
        throw new NotFoundError('Product not found');
      }
      return res.status(200).json(product);
    } else {
      const products = await Product.find();
      return res.status(200).json(products);
    }
  } catch (error) {
    next(error);
  }
};

export default retrieveProduct;