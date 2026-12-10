import { getAllProducts, getProductById, createProduct, updateProductById, deleteProduct } from '../models/productModel.js';

export const listProducts = () => getAllProducts();
export const findProduct = (id) => getProductById(id);
export const addProduct = (data) => createProduct(data);
export const updateProduct = (id, data) => updateProductById(id, data);
export const removeProduct = (id) => deleteProduct(id);
