import { ArticleModel } from "../models/article.model.js";
import { uploadArticleFiles } from "../services/articleUpload.service.js";

export class ArticleController {

  static async getAllArticles(_, res) {
    try {
      const response = await ArticleModel.getAllArticles();
      return res.status(response.status).json(response);
    } catch (error) {
      console.error("Error getAllArticles:", error);
      return res.status(500).json({
        success: false,
        message: "Error al obtener los artículos"
      });
    }
  }

  // Crear artículo con archivos
  static async createArticle(req, res) {
    try {
      const { name, description } = req.body;

      if (!name || !description) {
        return res.status(400).json({
          success: false,
          message: "Nombre y descripción son obligatorios"
        });
      }

      // Lógica delegada al servicio
      const uploadedFiles = await uploadArticleFiles(req.files);

      const response = await ArticleModel.createArticle({
        name,
        description,
        ...uploadedFiles
      });

      return res.status(response.status).json(response);

    } catch (error) {
      console.error("Error createArticle:", error);
      return res.status(500).json({
        success: false,
        message: "Error al crear el artículo"
      });
    }
}
  
  static async deleteArticle(req, res){
    const {id} = req.params;
    if(id){
      return res.status(400).json({success: false, message: "El parametro id está vacío."})
    }
    const response = await ArticleModel.delete(id);
    const {http_status, ...data} = response;
    if(!response.success){
      return res.status(http_status).json(data);
    }
    return res.status(http_status).json(data)
  }
}
