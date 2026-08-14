const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({ mensaje: "Bienvenido a la API de Canciones." });
});

const db = require("./app/models");
db.sequelize.sync()
  .then(() => {
    console.log("Base de datos sincronizada correctamente.");
  })
  .catch(err => {
    console.log("Fallo al sincronizar la base de datos: " + err.message);
  });

require("./app/routes/cancion.routes.js")(app);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}.`);
});