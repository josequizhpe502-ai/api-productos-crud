import { Router } from "express";
import * as productoController from '../controllers/producto.controller'

const router = Router();
router.get('/', productoController.listarProductos);
router.post('/', productoController.crearProducto);
router.get('/:id', productoController.obtenerProducto);
router.patch('/:id', productoController.actualizarProducto);
router.delete('/:id', productoController.eliminarProducto);


export default router;
