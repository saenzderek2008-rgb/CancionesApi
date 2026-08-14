module.exports = (sequelize, Sequelize) => {
  const Cancion = sequelize.define("cancion", {
    nombre: {
      type: Sequelize.STRING,
      allowNull: false
    },
    descripcion: {
      type: Sequelize.STRING,
      allowNull: false
    },
    artista: {
      type: Sequelize.STRING,
      allowNull: false
    },
    duracionSegundos: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    extension: {
      type: Sequelize.ENUM("mp3", "wav", "flac"),
      allowNull: false
    },
    album: {
      type: Sequelize.STRING,
      allowNull: false
    },
    anioLanzamiento: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    carnet: {
      type: Sequelize.STRING,
      allowNull: false,
      defaultValue: "1290-25-25631"
    }
  });

  return Cancion;
};