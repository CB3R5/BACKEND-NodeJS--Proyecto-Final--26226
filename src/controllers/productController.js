import { listProducts, findProduct, addProduct, updateProduct, removeProduct } from '../services/productService.js';

const validateProduct = (data) => {
    if (!data || typeof data !== 'object' || Array.isArray(data)) return null;
    const { name, category, price, description = '', size = '', color = '', imageUrl = '', stock = 0 } = data;
    if (typeof name !== 'string' || !name.trim() || typeof category !== 'string' || !category.trim() ||
        typeof price !== 'number' || !Number.isFinite(price) || price <= 0 ||
        typeof description !== 'string' || typeof size !== 'string' || typeof color !== 'string' ||
        typeof imageUrl !== 'string' || !Number.isInteger(stock) || stock < 0) return null;
    return {
        name: name.trim(), category: category.trim().toLowerCase(), price,
        description: description.trim(), size: size.trim(), color: color.trim(),
        imageUrl: imageUrl.trim(), stock,
    };
};

export const getProducts = async (req, res) => {
    try {
        res.json(await listProducts());
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los productos' });
    }
};

export const getProduct = async (req, res) => {
    try {
        const product = await findProduct(req.params.id);
        if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener el producto' });
    }
};

export const postProduct = async (req, res) => {
    try {
        const data = validateProduct(req.body);
        if (!data) return res.status(400).json({ error: 'Datos inválidos. name, category y price son obligatorios; stock debe ser un entero no negativo' });
        res.status(201).json(await addProduct(data));
    } catch (error) {
        res.status(500).json({ error: 'Error al crear el producto' });
    }
};

export const updateProductById = async (req, res) => {
    try {
        const data = validateProduct(req.body);
        if (!data) return res.status(400).json({ error: 'Datos inválidos para actualizar el producto' });
        const product = await updateProduct(req.params.id, data);
        if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar el producto' });
    }
};

export const removeProductById = async (req, res) => {
    try {
        const product = await removeProduct(req.params.id);
        if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
        res.json({ message: 'Producto eliminado correctamente', product });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar el producto' });
    }
};
