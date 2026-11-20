import express from 'express';
import {
testLogs,
testException,
testRejection

} from "./diagnostics.controller.js"

const diagRouter = express.Router ();

//Test de niveles  de log
//Get /test-logs

diagRouter.get ('/test-log',testLogs)


//prueba de manero de exception

  //prueba de excepcion
  //Get /test-exception

  diagRouter.get("/test-exception",testException)

  //Prueba de la rejection
  //get /test-rejection

  diagRouter.get("/test-exception",testRejection)
 




export default diagRouter;