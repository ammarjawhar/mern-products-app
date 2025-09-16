import Product from '../models/product.model.js';
import mongoose from 'mongoose';

export const createProduct = async (req, res) => {
  const product = req.body;
  if (!product.price || !product.name || !product.image) {
    return res.status(400).json({
      message: 'Invalid product data , please provide all fields',
      success: false,
    });
  }

  const newProduct = await Product(product);
  try {
    await newProduct.save();
    console.log('Product created successfully');
    res.status(201).json({
      message: 'Product created successfully',
      success: true,
      data: newProduct,
    });
  } catch (err) {
    console.log('Error creating product:', err);
    res.status(500).json({
      message: err.message,
      success: false,
    });
  }
};

export const deletedProduct = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      message: 'Invalid product ID',
      success: false,
    });
  }
  try {
    const deletedProduct = await Product.findByIdAndDelete(id);
    if (!deletedProduct) {
      return res.status(404).json({
        message: 'Product not found',
        success: false,
      });
    }
    res.status(200).json({
      message: 'Product deleted successfully',
      success: true,
      data: deletedProduct,
    });
  } catch (err) {
    console.log('Error deleting product:', err);
    res.status(500).json({
      message: err.message,
      success: false,
    });
  }
};

export const getProducts = async (_req, res) => {
  try {
    const products = await Product.find({});
    res.status(200).json({
      message: 'Products fetched successfully',
      success: true,
      data: products,
    });
  } catch (err) {
    console.log('Error fetching products:', err);
    res.status(500).json({
      message: err.message,
      success: false,
    });
  }
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({
      message: 'Invalid product ID',
      success: false,
    });
  }

  try {
    const updatedProduct = await Product.findByIdAndUpdate(id, updates, {
      new: true,
    });
    if (!updatedProduct) {
      return res.status(404).json({
        message: 'Product not found',
        success: false,
      });
    }
    res.status(200).json({
      message: 'Product updated successfully',
      success: true,
      data: updatedProduct,
    });
  } catch (err) {
    console.log('Error updating product:', err);
    res.status(500).json({
      message: err.message,
      success: false,
    });
  }
};
