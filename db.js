//TODO: Conexion a la base de datos
const mysql = require("mysql2");

const dbConfig = {
    host: "localhost",
    user: "root",
    password: "admin",
    database: "test_db"
}

const dbConection = mysql.createConnection(dbConfig);

dbConection.connect(err => {
    if (err) {
        console.error("Error conectando a la base de datos: ", err);
    } else {
        console.log("Conexión a la base de datos establecida");
        
     }
});

