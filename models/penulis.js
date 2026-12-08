module.exports = (sequelize, DataTypes) => {
  const Penulis = sequelize.define("Penulis", {
    nama: { type: DataTypes.STRING, allowNull: false }
  }, { tableName: "penulis" });
  Penulis.associate = (db) => Penulis.hasMany(db.Komik, { foreignKey: "penulisId", as: "komik" });
  return Penulis;
};
