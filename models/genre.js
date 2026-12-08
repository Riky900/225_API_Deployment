module.exports = (sequelize, DataTypes) => {
  const Genre = sequelize.define("Genre", {
    nama: { type: DataTypes.STRING, allowNull: false }
  }, { tableName: "genre" });
  Genre.associate = (db) => Genre.hasMany(db.Komik, { foreignKey: "genreId", as: "komik" });
  return Genre;
};
