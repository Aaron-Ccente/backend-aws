import { Router } from "express";
import notFoundRoutes from './notFound.routes.js'
import articleRoutes from './article.routes.js'

const router = Router();

// Rutas para articulo
router.use("/articles", articleRoutes)

// Rutas no encontradas
router.use(notFoundRoutes)

export default router