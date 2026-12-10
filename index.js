import express from "express";
import cors from "cors";

import productRouter from './src/routes/productRouter.js';
import authRouter from './src/routes/authRouter.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message:"API REST funcionando correctamente"});
});

app.use("/api/products", productRouter);
app.use("/auth", authRouter);
app.use("/api/auth", authRouter);

app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    const status = error.status || 500;
    res.status(status).json({ error: status === 500 ? 'Error interno del servidor' : error.message });
});

if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Servidor en http://localhost:${PORT}`);
    });
}

export default app;
