const db = require("../models");
const Cancion = db.cancion;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  const { nombre, descripcion, artista, duracionSegundos, extension, album, anioLanzamiento } = req.body;

  if (!nombre || !descripcion || !artista || !duracionSegundos || !extension || !album || !anioLanzamiento) {
    res.status(400).send({
      mensaje: "Todos los campos son obligatorios: nombre, descripcion, artista, duracionSegundos, extension, album, anioLanzamiento."
    });
    return;
  }

  const cancion = {
    nombre,
    descripcion,
    artista,
    duracionSegundos,
    extension,
    album,
    anioLanzamiento,
    carnet: "1290-25-25631"
  };

  Cancion.create(cancion)
    .then(data => {
      res.status(201).send(data);
    })
    .catch(err => {
      res.status(500).send({
        mensaje: err.message || "Ocurrio un error al registrar la cancion."
      });
    });
};

exports.findAll = (req, res) => {
  Cancion.findAll()
    .then(data => {
      res.status(200).send(data);
    })
    .catch(err => {
      res.status(500).send({
        mensaje: err.message || "Ocurrio un error al obtener las canciones."
      });
    });
};

exports.findByName = (req, res) => {
  const nombre = req.query.nombre;

  if (!nombre) {
    res.status(400).send({ mensaje: "Debe enviar el parametro de consulta 'nombre'." });
    return;
  }

  Cancion.findAll({ where: { nombre: { [Op.iLike]: `%${nombre}%` } } })
    .then(data => {
      res.status(200).send(data);
    })
    .catch(err => {
      res.status(500).send({
        mensaje: err.message || "Ocurrio un error al buscar las canciones."
      });
    });
};

exports.findOne = (req, res) => {
  const id = req.params.id;

  Cancion.findByPk(id)
    .then(data => {
      if (data) {
        res.status(200).send(data);
      } else {
        res.status(404).send({ mensaje: `No se encontro la cancion con id=${id}.` });
      }
    })
    .catch(err => {
      res.status(500).send({ mensaje: "Error al obtener la cancion con id=" + id });
    });
};

exports.update = (req, res) => {
  const id = req.params.id;

  Cancion.update(req.body, { where: { id: id } })
    .then(([num]) => {
      if (num == 1) {
        res.status(200).send({ mensaje: "La cancion fue actualizada exitosamente." });
      } else {
        res.status(404).send({
          mensaje: `No se pudo actualizar la cancion con id=${id}. Verifique que exista y que el body no este vacio.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({ mensaje: "Error al actualizar la cancion con id=" + id });
    });
};

exports.delete = (req, res) => {
  const id = req.params.id;

  Cancion.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.status(200).send({ mensaje: "La cancion fue eliminada exitosamente." });
      } else {
        res.status(404).send({ mensaje: `No se pudo eliminar la cancion con id=${id}.` });
      }
    })
    .catch(err => {
      res.status(500).send({ mensaje: "No se pudo eliminar la cancion con id=" + id });
    });
};