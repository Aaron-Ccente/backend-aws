import { Router } from "express";
import { ArticleController } from "../controllers/article.controller.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = Router();

// Ruta GET, obtiene todos los articulos

router.get("/", ArticleController.getAllArticles);

// Ruta POST, crear un articulo
router.post(
  "/",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "pdf", maxCount: 1 },
    { name: "video_ref", maxCount: 1 },
  ]),
  ArticleController.createArticle
);

// Ruta PUT, editar un articulo
// router.put("/", ArticleController.editArticle)

// Ruta DELETE, elimina un articulo
// router.delete("/", ArticleController.deleteArticle)

export default router;
