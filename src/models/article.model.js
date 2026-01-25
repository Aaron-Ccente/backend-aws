import { db } from "../database/db.js";

export class ArticleModel {

  static async getAllArticles() {
    try {
      const query = `SELECT * FROM articles`;
      const [rows] = await db.promise().query(query);

      if (rows.length === 0) {
        return {
          success: false,
          status: 404,
          message: "No hay artículos disponibles"
        };
      }

      return {
        success: true,
        status: 200,
        message: "Artículos obtenidos correctamente",
        data: rows
      };

    } catch (error) {
      console.error("Error getAllArticles:", error);
      return {
        success: false,
        status: 500,
        message: "Error al obtener los artículos"
      };
    }
  }

  // Crear artículo
  static async createArticle(data) {
    try {
      const { name, description, image, pdf, video_ref } = data;

      const query = `
        INSERT INTO articles (name, description, image, pdf, video_ref)
        VALUES (?, ?, ?, ?, ?)
      `;

      const [result] = await db.promise().query(query, [
        name,
        description,
        image,
        pdf,
        video_ref
      ]);

      return {
        success: true,
        status: 201,
        message: "Artículo creado con éxito",
        data: {
          id: result.insertId
        }
      };

    } catch (error) {
      console.error("Error createArticle:", error);
      return {
        success: false,
        status: 500,
        message: "Error al crear el artículo"
      };
    }
  }

  static async delete(id){
    try {
      const query = `DELETE FROM articles WHERE id = ?`;
      const [response] = await db.promise().query(query, [id]);
      if(response.affectedRows === 0){
        return {success: false, http_status: 404, message: "No se encontró el articulo"}
      }
      return {success: true, http_status: 200, message: "El articulo fue eliminado correctamente"}
    } catch (error) {
      console.error("Error al eliminar articulo: ", error)
      return {success:false, http_status:500, message: "Error interno."}
    }
  }
}
