// createProduct.js
import Product from '../../models/Products.js';
import { checkSchema, validationResult } from 'express-validator';
import logger from '../../utils/logger.js';
import { ConflictError } from '../../middleware/errorClasses.js';

export const createProductRules = checkSchema({
  name: {
    isString: true,
    notEmpty: true,
    errorMessage: 'Name is required and must be a string',
  },
  description: {
    isString: true,
    notEmpty: true,
    errorMessage: 'Description is required and must be a string',
  },
  stock: {
    isInt: true,
    notEmpty: true,
    errorMessage: 'Stock must be a non-negative integer',
  },
  price: {
    isInt: true,
    notEmpty: true,
    errorMessage: 'Price must be a non-negative integer',
  },
});

export const createProduct = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, description, stock, price } = req.body;
    
    const existingProduct = await Product.findOne({ name });
    if (existingProduct) {
      throw new ConflictError('Product with this name already exists');
    }

    const newProduct = await Product.create({ name, description, stock, price });
    res.status(201).json(newProduct);
  } catch (error) {
    logger.error(`Error creating product: ${error.message}`, {
      error: error.stack,
      requestBody: req.body
    });
    next(error);
  }
};

export default createProduct;