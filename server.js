import express from 'express';
import cors from 'cors';
import { PORT } from './src/config/config.js';
import apiAllRoutes from './src/routes/index.js';

const app =  express();

let corsOptions = {
  origin: 'http://localhost:3000'
};

// Configuracion basica
app.use(cors(corsOptions));
app.use(express.json());


// Rutas endpoint
app.use("/api", apiAllRoutes);

app.disable("x-powered-by");

app.listen(PORT, ()=>{
    console.log("Server run")
})