import express from 'express';

// Importando la accion que quiero enrutar 
import renderHome from "./home.controller.js";

// Creando un enrutador de express
const homeRouter = express.Router();

// Enrutando action methods del controlador de home
// Esto responde a un GET "/" (un get de la raiz)
homeRouter.get('/', renderHome);

// Exportando el enrutador
export default homeRouter;

