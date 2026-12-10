import express from "express";
// import path from 'path';
import * as teamServices from "./../services/teamServices";
import { errorDetail, getImageFile, uploadImage } from "../upload";
import { Team } from "../types";

const router = express.Router();

router.get("/", async (_, res) => {
  try {
    const teams = await teamServices.getTeams();
    res.send(teams);
  } catch (error) {
    // Manejar el error
    res.status(500).send("Error al obtener equipos");
  }
  // res.send(teamServices.getTeams())
});

router.get("/:id", async (req, res) => {
  try {
    const team = await teamServices.getTeamById(req.params.id);

    if (team) {
      res.send(team);
    } else {
      res.status(404).send("Equipo no encontrado");
    }
  } catch (error) {
    res.status(500).send("Error al obtener equipo por id");
  }
  //   res.send(teamServices.getTeamById(req.params.id));
});

router.post("/", async (req, res) => {
  const id = req.body.id;
  if (!id) {
    res.status(400).json("Falta el id de la escudería");
    return;
  }
  const file = getImageFile(req, res);
  if (file === undefined) return;

  try {
    const image = await uploadImage(file, "teams");
    const newTeam = await teamServices.addTeam({
      id,
      fullImage: {
        light: "",
      },
      miniImage: {
        light: image,
      },
    });
    res.json(id === "default" ? "Se ha subido el archivo Default" : newTeam);
  } catch (error) {
    const detail = errorDetail(error);
    console.error("POST /api/teams", detail);
    res.status(500).json(`No se pudo subir la imagen, ${detail}`);
  }
});

router.put("/", async (req, res) => {
  const { id, typeImage, theme } = req.body;
  if (!id) {
    res.status(400).json("Falta el id de la escudería");
    return;
  }
  if (typeImage !== "fullImage" && typeImage !== "miniImage") {
    res.status(400).json("typeImage debe ser fullImage o miniImage");
    return;
  }
  if (theme !== "light" && theme !== "dark") {
    res.status(400).json("theme debe ser light o dark");
    return;
  }
  const file = getImageFile(req, res);
  if (file === undefined) return;

  try {
    const teamKey = await teamServices.getTeamNodeById(id);
    const team = await teamServices.getTeamById(id);
    if (teamKey === null || team === null) {
      res.status(404).json("Escudería no encontrada");
      return;
    }

    const image = await uploadImage(file, "teams");
    const typeImageKey: "fullImage" | "miniImage" = typeImage;
    const themeKey: "light" | "dark" = theme;
    team[typeImageKey][themeKey] = image;

    const updateTeam = await teamServices.updateTeam(teamKey, team);
    res.json(updateTeam);
  } catch (error) {
    const detail = errorDetail(error);
    console.error("PUT /api/teams", detail);
    res.status(500).json(`No se pudo actualizar la imagen, ${detail}`);
  }
});

router.get("/:id/image/:typeImage/:theme?", async (req, res) => {
  const { id, typeImage, theme } = req.params;

  try {
    const team = await teamServices.getTeamById(id);

    if (team) {
      let image;

      if (typeImage === "fullImage") {
        if (theme === "light" || theme === undefined) {
          image = team?.fullImage.light;
        } else if (theme === "dark") {
          if (team?.fullImage.dark === undefined) {
            image = team?.fullImage.light;
          } else {
            image = team?.fullImage.dark;
          }
        }
      } else if (typeImage === "miniImage") {
        if (theme === "light" || theme === undefined) {
          image = team?.miniImage.light;
        } else if (theme === "dark") {
          if (team?.miniImage.dark === undefined) {
            image = team?.miniImage.light;
          } else {
            image = team?.miniImage.dark;
          }
        }
      }
      res.redirect(image || "");
    } else {
      const def = (await teamServices.getTeamById("default")) as Team;
      res.redirect(def.miniImage.light);
    }
  } catch (error) {
    res.status(500).send("Error al obtener conductor por id");
  }

  // const pathImage = path.resolve(__dirname, `../../uploads/teams/${image}`);
  // // const pathImage = path.resolve(__dirname, `../../uploads/teams/${imageTeam}`);

  // if (fs.existsSync(pathImage)) {
  //   res.sendFile(pathImage);
  // } else {
  //   const pathNoImage = path.resolve(
  //     __dirname,
  //     "../../uploads/teams/Default.png"
  //   );
  //   res.sendFile(pathNoImage);
  // }
});

export default router;
