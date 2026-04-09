import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  stock: {
    type: Number,
    required: true,
    min: 0
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  owner: {
    type: Object,
    default: {
      name: "Riley Joisten",
      bannerId: 1007090772,
      githubId: 12
    }
  }
 
}, { 
  timestamps: true  // This will add createdAt and updatedAt fields automatically
});
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

export default Product;
