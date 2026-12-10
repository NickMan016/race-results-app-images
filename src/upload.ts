import path from "path";
import fs from "fs-extra";
import { v4 as uuidv4 } from "uuid";
import { v2 as cloudinary } from "cloudinary";
import { Request, Response } from "express";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const IMAGE_TYPES = ["image/png", "image/jpeg"];

// Devuelve la imagen subida en el campo "image", o responde 400 y devuelve undefined.
export const getImageFile = (req: Request, res: Response): any => {
  const file: any = req.files?.image;

  if (file === undefined || Array.isArray(file)) {
    res.status(400).json("No se subió un archivo");
    return undefined;
  }
  if (!IMAGE_TYPES.includes(file.mimetype)) {
    res.status(400).json("El archivo no es una imagen");
    return undefined;
  }
  return file;
};

// Sube la imagen a Cloudinary y devuelve su URL. La copia local se borra al terminar.
export const uploadImage = async (file: any, folder: string): Promise<string> => {
  const dir = path.join(__dirname, "..", "..", "uploads", folder);
  const filePath = path.join(dir, `${uuidv4()}.${file.mimetype.split("/")[1]}`);

  await fs.ensureDir(dir);
  await file.mv(filePath);
  try {
    const response = await cloudinary.uploader.upload(filePath);
    return response.secure_url;
  } finally {
    await fs.remove(filePath).catch(() => undefined);
  }
};

// Cloudinary rechaza con objetos simples, que se imprimen como [object Object].
export const errorDetail = (error: unknown): string =>
  error instanceof Error ? error.message : JSON.stringify(error);
