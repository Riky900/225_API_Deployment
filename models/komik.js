module.exports = (sequelize, DataTypes) => {
  const Komik = sequelize.define("Komik", {
    judul: { type: DataTypes.STRING, allowNull: false },
    penulisId: { type: DataTypes.INTEGER, allowNull: false },
    genreId: { type: DataTypes.INTEGER, allowNull: false }
  }, { tableName: "komik" });
  Komik.associate = (db) => {
    Komik.belongsTo(db.Penulis, { foreignKey: "penulisId", as: "penulis" });
    Komik.belongsTo(db.Genre, { foreignKey: "genreId", as: "genre" });
  };
  return Komik;
};
