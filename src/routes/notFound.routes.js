import { Router } from "express";

const router = Router();

// Captura cualquier método y cualquier ruta no definida
router.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint no encontrado",
    method: req.method,
    path: req.originalUrl,
    timestamp: new Date().toISOString()
  });
});

export default router;
