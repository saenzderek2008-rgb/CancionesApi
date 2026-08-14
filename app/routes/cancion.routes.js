module.exports = app => {
  const canciones = require("../controllers/cancion.controller.js");
  const router = require("express").Router();

  router.post("/", canciones.create);
  router.get("/", canciones.findAll);
  router.get("/buscar", canciones.findByName);
  router.get("/:id", canciones.findOne);
  router.put("/:id", canciones.update);
  router.delete("/:id", canciones.delete);

  app.use("/api/canciones", router);
};