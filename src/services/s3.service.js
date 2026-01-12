import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import { AWS_ACCESS_KEY_ID, AWS_BUCKET, AWS_CLOUDFRONT_URL, AWS_REGION, AWS_SECRET_ACCESS_KEY } from "../config/aws.s3.js";

const s3 = new S3Client({
  region: AWS_REGION,
  credentials: {
    accessKeyId: AWS_ACCESS_KEY_ID,
    secretAccessKey: AWS_SECRET_ACCESS_KEY
  }
});

const BUCKET = AWS_BUCKET;

/**
 * Sube un archivo a S3
 */
export const uploadFileToS3 = async ({
  fileBuffer,
  fileName,
  mimeType,
  folder
}) => {
  try {
    const key = `${folder}/${Date.now()}-${fileName}`;

    const command = new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      Body: fileBuffer,
      ContentType: mimeType
    });

    await s3.send(command);

    return {
      success: true,
      key,
      url: AWS_CLOUDFRONT_URL
        ? `${AWS_CLOUDFRONT_URL}/${key}`
        : `https://${BUCKET}.s3.amazonaws.com/${key}`
    };

  } catch (error) {
    console.error("Error al subir a S3:", error);
    throw new Error("No se pudo subir el archivo a S3");
  }
};

/**
 * Elimina un archivo de S3
 */
export const deleteFileFromS3 = async (key) => {
  try {
    const command = new DeleteObjectCommand({
      Bucket: BUCKET,
      Key: key
    });

    await s3.send(command);
    return true;

  } catch (error) {
    console.error("Error al eliminar de S3:", error);
    throw new Error("No se pudo eliminar el archivo de S3");
  }
};
