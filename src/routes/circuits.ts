import express from 'express';
// import path from 'path';
import * as circuitServices from '../services/circuitServices';
import { errorDetail, getImageFile, uploadImage } from '../upload';
import { Circuit } from '../types';

const router = express.Router();

router.get('/', async (_, res) => {
    try {
        const drivers = await circuitServices.getCircuits();
        res.send(drivers);
    } catch (error) {
        // Manejar el error
        res.status(500).send('Error al obtener circuitos');
    }
});

router.get('/:id', async (req, res) => {
    try {
        const driver = await circuitServices.getCircuitById(req.params.id);

        if (driver) {
            res.send(driver);
        } else {
            res.status(404).send('Circuito no encontrado');
        }
    } catch (error) {
        res.status(500).send('Error al obtener circuito por id');
    }
});

router.post('/', async (req, res) => {
    const id = req.body.id;
    if (!id) {
        res.status(400).json('Falta el id del circuito');
        return;
    }
    const file = getImageFile(req, res);
    if (file === undefined) return;

    try {
        const image = await uploadImage(file, 'circuits');
        const newCircuit = await circuitServices.addCircuit({ id, image });
        res.json(id === 'default' ? 'Se ha subido el archivo Default' : newCircuit);
    } catch (error) {
        const detail = errorDetail(error);
        console.error('POST /api/circuits', detail);
        res.status(500).json(`No se pudo subir la imagen, ${detail}`);
    }
});

// router.put('/', async (req, res) => {
//     const { id } = req.body;

//     if (!req.files || Object.keys(req.files).length === 0) {
//         res.json('No se subió un archivo');
//     } else {
//         const file: any = req.files.image;

//         if (file.mimetype === 'image/png' || file.mimetype === 'image/jpeg') {
//             const image = `${uuidv4()}.${file.mimetype.split('/')[1]}`;
//             const circuit = circuitServices.getCircuitById(id);
            
//             await fs.ensureDir(`${__dirname}/../../uploads/circuits`);
//             await file.mv(`${__dirname}/../../uploads/circuits/${image}`, (err: any) => {
//                 if (err) {
//                     res.json(`No se pudo subir el archivo, ${err}`);
//                 } else {
//                     fs.unlink(`${__dirname}/../../uploads/drivers/${circuit?.image}`);
//                     const updateCircuit = circuitServices.updateCircuit({
//                         id,
//                         image
//                     });

//                     res.json(updateCircuit);
//                 }
//             });

//         } else {
//             res.json('El archivo no es una imagen');
//         }
//     }
// });

router.get('/:id/image', async (req, res) => {
    try {
        const circuit = await circuitServices.getCircuitById(req.params.id);

        if (circuit) {
            res.redirect(circuit.image);
        } else {
            const def = await circuitServices.getCircuitById('default') as Circuit;
            res.redirect(def.image);
        }
    } catch (error) {
        res.status(500).send('Error al obtener conductor por id');
    }
});

export default router;