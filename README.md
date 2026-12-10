# Race Results Images API

*[Leer en español](#español)*

Race Results Images API serves the driver photos, team logos and circuit maps of [Race Results](https://github.com/NickMan016/race-results) ([live demo](https://race-results.netlify.app/)), a Formula 1 web app. The images are stored in **Cloudinary**, and **Firebase Realtime Database** keeps which image belongs to each driver, team and circuit.

The IDs are the same ones the [Jolpica F1 API](https://github.com/jolpica/jolpica-f1) uses (`max_verstappen`, `red_bull`, `monaco`…), so the front end can build an image URL straight from the race data and use it in an `<img>` tag.

## Endpoints

### Reading

| Method and path | What it does |
|---|---|
| `GET /api/drivers/:id/image` | Redirects to the driver's photo, or to the default photo if the driver has none |
| `GET /api/teams/:id/image/:typeImage/:theme?` | Redirects to the team's logo. `typeImage` is `miniImage` or `fullImage`, and `theme` is `light` (the default) or `dark`, which falls back to `light` when the team has no dark version |
| `GET /api/circuits/:id/image` | Redirects to the circuit's map, or to the default map if the circuit has none |
| `GET /api/drivers`, `/api/teams`, `/api/circuits` | Lists every entry with its image URLs |
| `GET /api/drivers/:id`, `/api/teams/:id`, `/api/circuits/:id` | Returns one entry, or 404 |
| `GET /test` | Health check: returns `App running` |

### Loading images

These need the `x-api-key` header set to the server's `ADMIN_API_KEY`, and take a `multipart/form-data` body with the `image` (PNG or JPEG) and the `id`. They upload the image to Cloudinary and save its URL in Firebase.

| Method and path | What it does |
|---|---|
| `POST /api/drivers`, `/api/teams`, `/api/circuits` | Adds an image. With `id` set to `default`, it sets the fallback image |
| `PUT /api/drivers` | Replaces a driver's photo, or adds the driver if it is missing |
| `PUT /api/teams` | Replaces one of a team's logos, chosen with `typeImage` (`miniImage` or `fullImage`) and `theme` (`light` or `dark`) |

## Tech stack

- **Node.js**, **Express** and **TypeScript**
- **Cloudinary** for storing the images, **Firebase Realtime Database** (through **firebase-admin**) for the data
- **express-fileupload** for uploads
- Deployed on **Render**

## Running it locally

Requires Node.js 18 or later, a [Cloudinary](https://cloudinary.com/) account, and a Firebase project with a Realtime Database and a service account key.

```bash
git clone https://github.com/NickMan016/race-results-app-images.git
cd race-results-app-images
npm install
cp .env.example .env   # then fill in your Firebase and Cloudinary settings
npm run dev
```

The API listens on `http://localhost:5000`. It stops at startup if the Firebase variables are missing.

| Variable | What it is |
|---|---|
| `PORT` | Port to listen on. Default: `5000` |
| `CLIENT_EMAIL`, `PRIVATE_KEY`, `PROJECT_ID` | From your Firebase service account key. The private key can keep its line breaks as `\n` |
| `DATABASE_URL` | Your Realtime Database URL |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | From your Cloudinary dashboard |
| `ADMIN_API_KEY` | Key for loading images, sent in the `x-api-key` header. Without it, nobody can load images |

| Script | What it does |
|---|---|
| `npm run dev` | Starts the API in development mode, restarting on changes |
| `npm run tsc` | Compiles the TypeScript into `build/` |
| `npm start` | Runs the compiled API (run `npm run tsc` first) |

---

## Español

Race Results Images API sirve las fotos de los pilotos, los logos de las escuderías y los mapas de los circuitos de [Race Results](https://github.com/NickMan016/race-results) ([ver demo](https://race-results.netlify.app/)), una aplicación web de Fórmula 1. Las imágenes se guardan en **Cloudinary**, y **Firebase Realtime Database** guarda qué imagen corresponde a cada piloto, escudería y circuito.

Los IDs son los mismos que usa la [API de Jolpica F1](https://github.com/jolpica/jolpica-f1) (`max_verstappen`, `red_bull`, `monaco`…), así que el front end arma la URL de la imagen directamente con los datos de la carrera y la usa en una etiqueta `<img>`.

### Endpoints

#### Lectura

| Método y ruta | Qué hace |
|---|---|
| `GET /api/drivers/:id/image` | Redirige a la foto del piloto, o a la foto por defecto si no tiene |
| `GET /api/teams/:id/image/:typeImage/:theme?` | Redirige al logo de la escudería. `typeImage` es `miniImage` o `fullImage`, y `theme` es `light` (por defecto) o `dark`, que usa `light` si la escudería no tiene versión oscura |
| `GET /api/circuits/:id/image` | Redirige al mapa del circuito, o al mapa por defecto si no tiene |
| `GET /api/drivers`, `/api/teams`, `/api/circuits` | Lista todas las entradas con las URLs de sus imágenes |
| `GET /api/drivers/:id`, `/api/teams/:id`, `/api/circuits/:id` | Devuelve una entrada, o 404 |
| `GET /test` | Comprobación de salud: devuelve `App running` |

#### Carga de imágenes

Necesitan el header `x-api-key` con el valor de `ADMIN_API_KEY` del servidor, y reciben un cuerpo `multipart/form-data` con la imagen en `image` (PNG o JPEG) y el `id`. Suben la imagen a Cloudinary y guardan su URL en Firebase.

| Método y ruta | Qué hace |
|---|---|
| `POST /api/drivers`, `/api/teams`, `/api/circuits` | Agrega una imagen. Con `id` igual a `default`, define la imagen por defecto |
| `PUT /api/drivers` | Reemplaza la foto de un piloto, o lo agrega si no existe |
| `PUT /api/teams` | Reemplaza uno de los logos de una escudería, elegido con `typeImage` (`miniImage` o `fullImage`) y `theme` (`light` o `dark`) |

### Tecnologías

Node.js, Express y TypeScript, Cloudinary para guardar las imágenes, Firebase Realtime Database (con firebase-admin) para los datos y express-fileupload para las subidas. Desplegada en Render.

### Correrla en local

Necesitas Node.js 18 o más reciente, una cuenta de [Cloudinary](https://cloudinary.com/) y un proyecto de Firebase con Realtime Database y una llave de cuenta de servicio.

```bash
git clone https://github.com/NickMan016/race-results-app-images.git
cd race-results-app-images
npm install
cp .env.example .env   # luego llena tus datos de Firebase y Cloudinary
npm run dev
```

La API escucha en `http://localhost:5000`. Si faltan las variables de Firebase, se detiene al arrancar.

| Variable | Qué es |
|---|---|
| `PORT` | Puerto en el que escucha. Por defecto: `5000` |
| `CLIENT_EMAIL`, `PRIVATE_KEY`, `PROJECT_ID` | De la llave de tu cuenta de servicio de Firebase. La llave privada puede llevar sus saltos de línea como `\n` |
| `DATABASE_URL` | La URL de tu Realtime Database |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | De tu panel de Cloudinary |
| `ADMIN_API_KEY` | Llave para cargar imágenes, que se manda en el header `x-api-key`. Sin ella, nadie puede cargar imágenes |
