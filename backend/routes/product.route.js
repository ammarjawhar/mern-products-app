import express from 'express';
import {
  createProduct,
  deletedProduct,
  getProducts,
  updateProduct,
} from '../controllers/product.controller.js';

const router = express.Router();
router.route('/').get(getProducts).post(createProduct);
router.route('/:id').patch(updateProduct).delete(deletedProduct);
export default router;
