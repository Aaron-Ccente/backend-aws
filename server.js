import express from 'express';
import cors from 'cors';
import { PORT } from './src/config/config.js';
import apiAllRoutes from './src/routes/index.js';

const app =  express();

// Configuracion basica
app.use(cors());
app.use(express.json());

// Rutas endpoint
app.use("/api", apiAllRoutes);

app.listen(PORT, ()=>{
    console.log("Server run")
})