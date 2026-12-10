import express from 'express';
// import path from 'path';
import * as driverServices from './../services/driverServices';
import { errorDetail, getImageFile, uploadImage } from '../upload';
import { Driver } from '../types';

const router = express.Router();

router.get('/', async (_, res) => {
    try {
        const drivers = await driverServices.getDrivers();
        res.send(drivers);
    } catch (error) {
        // Manejar el error
        res.status(500).send('Error al obtener conductores');
    }
});

router.get('/:id', async (req, res) => {
    try {
        const driver = await driverServices.getDriverById(req.params.id);

        if (driver) {
            res.send(driver);
        } else {
            res.status(404).send('Conductor no encontrado');
        }
    } catch (error) {
        res.status(500).send('Error al obtener conductor por id');
    }
});

router.post('/', async (req, res) => {
    const id = req.body.id;
    if (!id) {
        res.status(400).json('Falta el id del piloto');
        return;
    }
    const file = getImageFile(req, res);
    if (file === undefined) return;

    try {
        const image = await uploadImage(file, 'drivers');
        const newDriver = await driverServices.addDriver({ id, image });
        res.json(id === 'default' ? 'Se ha subido el archivo Default' : newDriver);
    } catch (error) {
        const detail = errorDetail(error);
        console.error('POST /api/drivers', detail);
        res.status(500).json(`No se pudo subir la imagen, ${detail}`);
    }
});

router.put('/', async (req, res) => {
    const id = req.body.id;
    if (!id) {
        res.status(400).json('Falta el id del piloto');
        return;
    }
    const file = getImageFile(req, res);
    if (file === undefined) return;

    try {
        const image = await uploadImage(file, 'drivers');
        const driver = await driverServices.updateDriver({ id, image });
        res.json(driver);
    } catch (error) {
        const detail = errorDetail(error);
        console.error('PUT /api/drivers', detail);
        res.status(500).json(`No se pudo actualizar la imagen, ${detail}`);
    }
});

router.get('/:id/image', async (req, res) => {
    try {
        const driver = await driverServices.getDriverById(req.params.id);

        if (driver) {
            res.redirect(driver.image);
        } else {
            const def = await driverServices.getDriverById('default') as Driver;
            res.redirect(def.image);
        }
    } catch (error) {
        res.status(500).send('Error al obtener conductor por id');
    }
});

export default router;