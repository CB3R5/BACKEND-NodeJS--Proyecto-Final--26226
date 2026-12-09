import express from "express";
import cors from "cors";

import jerseyRouter from './src/routes/jerseyRouter.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message:"API REST funcionando correctamente"});
});

app.use("/api/jerseys", jerseyRouter);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});