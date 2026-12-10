import "dotenv/config";
import express from "express";
import cors from "cors";
import driverRouter from "./routes/drivers";
import teamRouter from "./routes/teams";
import circuitRouter from "./routes/circuits";
import fileUpload from "express-fileupload";
import { requireApiKeyForWrites } from "./auth";

const PORT = process.env.PORT || 5000;
// Sin "/" al final: el header Origin nunca lo lleva.
const allowedOrigins = ["https://race-results.netlify.app"];
const localPort = 3000;
const app = express();
// Antes de leer el cuerpo, para que una escritura sin llave ni siquiera suba el archivo.
app.use("/api", requireApiKeyForWrites);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload());
app.use(
  cors({
    origin: function (origin, callback) {
      // Verificar si el origen está en la lista de permitidos o si es una solicitud de API
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        (origin.startsWith("http://localhost:") &&
          origin.endsWith(`:${localPort}`))
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
  })
);

app.get("/test", (_, res) => {
  res.send("App running");
});

app.use("/api/drivers", driverRouter);
app.use("/api/teams", teamRouter);
app.use("/api/circuits", circuitRouter);

app.listen(PORT, () => {
  console.log(`App running in port ${PORT}`);
});
