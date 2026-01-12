
import { uploadFileToS3 } from "./s3.service.js";

export const uploadArticleFiles = async (files) => {
  let image = null;
  let pdf = null;
  let video_ref = null;

  if (files?.image?.[0]) {
    const result = await uploadFileToS3({
      fileBuffer: files.image[0].buffer,
      fileName: files.image[0].originalname,
      mimeType: files.image[0].mimetype,
      folder: "articles/images"
    });
    image = result.url;
  }

  if (files?.pdf?.[0]) {
    const result = await uploadFileToS3({
      fileBuffer: files.pdf[0].buffer,
      fileName: files.pdf[0].originalname,
      mimeType: files.pdf[0].mimetype,
      folder: "articles/pdfs"
    });
    pdf = result.url;
  }

  if (files?.video_ref?.[0]) {
    const result = await uploadFileToS3({
      fileBuffer: files.video_ref[0].buffer,
      fileName: files.video_ref[0].originalname,
      mimeType: files.video_ref[0].mimetype,
      folder: "articles/videos"
    });
    video_ref = result.url;
  }

  return { image, pdf, video_ref };
};
