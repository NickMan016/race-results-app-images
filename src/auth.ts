import { NextFunction, Request, Response } from "express";
import { createHash, timingSafeEqual } from "crypto";

const READ_METHODS = ["GET", "HEAD", "OPTIONS"];

// Compara los hashes para que la comparación tarde lo mismo sin importar el largo de la llave.
const sameKey = (a: string, b: string): boolean =>
  timingSafeEqual(
    createHash("sha256").update(a).digest(),
    createHash("sha256").update(b).digest()
  );

// Las lecturas son públicas: el sitio las usa en etiquetas <img>.
// Todo lo demás (subir o reemplazar imágenes) necesita el header x-api-key con ADMIN_API_KEY.
// Si ADMIN_API_KEY no está definida, nadie puede escribir.
export const requireApiKeyForWrites = (req: Request, res: Response, next: NextFunction) => {
  if (READ_METHODS.includes(req.method)) {
    next();
    return;
  }

  const adminKey = process.env.ADMIN_API_KEY;
  const sentKey = req.header("x-api-key");

  if (!adminKey || !sentKey || !sameKey(sentKey, adminKey)) {
    res.status(401).json("No autorizado");
    return;
  }

  next();
};
