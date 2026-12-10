# Yonicross API

API REST en Node.js y Express para el catálogo de prueba de Yonicross, una tienda de indumentaria y equipamiento de motocross. El catálogo admite artículos como buzos, remeras, guantes, gorras, antiparras y cascos. Los productos se guardan en Firestore y las operaciones de escritura se protegen con JWT.

## Estado del proyecto

Actualmente incluye registro e inicio de sesión de usuarios, lectura y CRUD de productos, validación básica de datos, persistencia en Firebase Firestore y respuestas de error HTTP. El registro guarda la contraseña como hash derivado con `scrypt`; el login devuelve un token Bearer.

El objetivo general es evolucionar hacia una tienda online con experiencia similar a Tienda Nube. El carrito de compras, la creación de pedidos, el cálculo de envíos y la integración de pagos todavía no están implementados.

## Tecnologías

- Node.js con ESModules
- Express y CORS
- Firebase Firestore
- JSON Web Tokens (JWT)
- Variables de entorno con dotenv

## Requisitos

- Node.js y npm
- Un proyecto Firebase con Firestore habilitado

## Instalación y ejecución

```bash
npm install
```

Copiá `.env.example` a `.env` y completá los valores del proyecto Firebase y un secreto JWT propio. Luego ejecutá:

```bash
npm run dev
```

Para iniciar en modo normal:

```bash
npm start
```

El servidor usa `PORT` cuando está definido y, de lo contrario, el puerto `3000`.

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `PORT` | Puerto local del servidor (opcional; por defecto `3000`) |
| `FIREBASE_API_KEY` | API key de la app web de Firebase |
| `FIREBASE_AUTH_DOMAIN` | Dominio de autenticación del proyecto Firebase |
| `FIREBASE_PROJECT_ID` | ID del proyecto Firebase |
| `FIREBASE_STORAGE_BUCKET` | Bucket de Storage del proyecto |
| `FIREBASE_MESSAGING_SENDER_ID` | Sender ID de Firebase |
| `FIREBASE_APP_ID` | ID de la app web de Firebase |
| `JWT_SECRET` | Secreto largo, aleatorio y privado para firmar tokens |

En Vercel, cargá estas variables en **Project → Settings → Environment Variables** para cada entorno que corresponda y volvé a desplegar. El proyecto exporta la aplicación Express para que Vercel enrute las solicitudes a sus endpoints; el listener local se inicia solo fuera de producción. No agregues un rewrite general que reemplace cada URL por `/index.js`, porque Express recibiría esa ruta reescrita y respondería 404. No subas `.env` ni compartas `JWT_SECRET`; el archivo `.env.example` solo contiene marcadores vacíos. La configuración de Firebase usada por este código corresponde al SDK web y no requiere guardar una clave privada de cuenta de servicio.

## API

### Autenticación

| Método | Ruta | Descripción |
| --- | --- | --- |
| `POST` | `/auth/register` | Registra una cuenta y devuelve usuario y token |
| `POST` | `/auth/login` | Valida credenciales y devuelve usuario y token |

Registro:

```json
{
  "name": "Piloto de prueba",
  "email": "piloto@example.com",
  "password": "una-clave-segura"
}
```

### Productos

| Método | Ruta | Descripción | Autenticación |
| --- | --- | --- | --- |
| `GET` | `/api/products` | Lista todos los productos | No |
| `GET` | `/api/products/:id` | Obtiene un producto | No |
| `POST` | `/api/products/create` | Crea un producto | Bearer token |
| `PUT` / `PATCH` | `/api/products/:id` | Actualiza un producto | Bearer token |
| `DELETE` | `/api/products/:id` | Elimina un producto | Bearer token |

Ejemplo de producto:

```json
{
  "name": "Guantes Yonicross Enduro",
  "category": "guantes",
  "price": 25000,
  "description": "Guantes livianos para motocross",
  "size": "M",
  "color": "Negro",
  "imageUrl": "https://example.com/guantes.jpg",
  "stock": 12
}
```

`name`, `category` y `price` son obligatorios. `description`, `size`, `color`, `imageUrl` y `stock` son opcionales; `stock` por defecto es `0`. Para endpoints protegidos, enviá `Authorization: Bearer <token>`.

### Respuestas de error

La API responde con `400` ante datos inválidos, `401` cuando falta autenticación o las credenciales son incorrectas, `403` cuando el token no es válido, `404` ante productos o rutas inexistentes, `409` si el email ya está registrado y `500` ante errores internos o de Firestore.

## Firestore

La API crea documentos en las colecciones `products` y `users` al registrar productos y usuarios. No guardes documentos con contraseñas en texto plano. Para una tienda real, hay que configurar reglas de seguridad de Firestore y restringir el acceso de clientes; la API debe ser el punto de control de las operaciones protegidas.

## Estructura

```text
src/
  config/       conexión a Firebase
  controllers/  validación HTTP y respuestas
  middlewares/  validación de JWT
  models/       acceso a Firestore
  routes/       rutas de la API
  services/     lógica de usuarios y productos
```
