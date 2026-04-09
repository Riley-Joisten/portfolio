
import Product from '../../models/Products.js';
import { NotFoundError, ConflictError } from '../../middleware/errorClasses.js';

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if the updated name already exists for another product
    if (updateData.name) {
      const existingProduct = await Product.findOne({ name: updateData.name, _id: { $ne: id } });
      if (existingProduct) {
        throw new ConflictError('Product with this name already exists');
      }
    }

    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true });

    if (!updatedProduct) {
      throw new NotFoundError('Product not found');
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    next(error);
  }
};

export default updateProduct;