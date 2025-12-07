import { Request, Response, NextFunction } from "express";

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
    console.error(" Error capturado:", err);

    const status = err.status || 500;

    res.status(status).json({
        ok: false,
        status,
        message: err.message || "Error interno del servidor",
        details: err.details || null
    });
}