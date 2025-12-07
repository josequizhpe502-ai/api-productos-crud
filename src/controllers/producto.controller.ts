import { NextFunction, Request, Response } from "express";
import ProductoModel from "../models/producto.model";  


// ****************************************************
// LISTar Productos
// ****************************************************
export const listarProductos = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const productos = await ProductoModel.findAll({
            order: [['createdAt', 'DESC']]    
        });

        res.json({
            ok: true,
            total: productos.length,
            data: productos.map(p => ({
                id: p.id,
                nombre: p.nombre,
                categoria: p.categoria,
                precio: Number(p.precio),
                stock: p.stock,
                activo: p.activo
            }))
        });

    } catch (error: any) {
        next(error);
    }
};

// ****************************************************
// Crear Producto
// ****************************************************


export const crearProducto = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { nombre, descripcion, categoria, precio, stock } = req.body;

        // validacion basica
        if (!nombre || !descripcion || !categoria || precio==null || stock == null) {
            return res.status(400).json({ error: 'Faltan campos requeridos' });
        }

        const producto = await ProductoModel.create({
            nombre,
            descripcion,
            categoria,
            precio,
            stock
        });

        res.status(201).json({
            id: producto.id,
            nombre: producto.nombre,
            descripcion: producto.descripcion,
            categoria: producto.categoria,
            precio: Number(producto.precio),
            stock: producto.stock,
            activo: producto.activo
        });
    } catch (error: any) {
        if (error.name == 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ ok: false, message: 'Ya existe un producto con ese nombre' });
        }
        next(error);
        
    }
};


// ****************************************************
// OBTENER Producto
// ****************************************************

export const obtenerProducto = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = parseInt(req.params.id);

        if (isNaN(id)) {
            return res.status(400).json({ ok: false, message: 'ID inválido' });
        }

        const producto = await ProductoModel.findByPk(id);

        if (!producto) {
            return res.status(404).json({ ok: false, message: 'Producto no encontrado' });
        }

        res.json({
            ok: true,
            data: {
                id: producto.id,
                nombre: producto.nombre,
                descripcion: producto.descripcion,
                categoria: producto.categoria,
                precio: Number(producto.precio),
                stock: producto.stock,
                activo: producto.activo
            }            
        });

    } catch (error: any) {
        next(error);
    }
};

// ****************************************************
// ACTUALIZAR Productos
// ****************************************************

export const actualizarProducto = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ ok: false, message: 'ID inválido' });
        }
        const producto = await ProductoModel.findByPk(id);

        if (!producto) {
            return res.status(404).json({ ok: false, message: 'Producto no encontrado' });
        }
        await producto.update(req.body);

        res.json({
            ok: true,
            message: 'Producto actualizado',
            data: {
                id: producto.id,
                nombre: producto.nombre,
                precio: Number(producto.precio),
                stock: producto.stock
            }
        });
    } catch (error: any) {
        next(error);
    }
};

// ****************************************************
// ELIMINAR Productos
// ****************************************************

export const eliminarProducto = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json({ ok: false, message: 'ID inválido' });
        }
        const producto = await ProductoModel.findByPk(id);

        if (!producto) {
        return res.status(404).json({ ok: false, message: 'Producto no encontrado' });
        }

        await producto.update({ activo: false });
        res.status(204).send();
    } catch (error: any) {
        next(error);
    }
};