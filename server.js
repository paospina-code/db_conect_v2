//TODO: Logica de negocio del servidor
const express = require("express");
const database = require("./db");

const app = express();
const PORT = 3000;


app.use(express.json());
app.use(express.static("public"));

//TODO: Rutas de la API

//

app.listen(PORT, () => {
    console.log('Servidor escuchando en el puerto ${PORT}');

})


