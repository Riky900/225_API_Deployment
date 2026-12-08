const { Komik, Penulis, Genre } = require("../models");
module.exports = require("./crud")(Komik, ["judul", "penulisId", "genreId"], [
  { model: Penulis, as: "penulis" },
  { model: Genre, as: "genre" }
]);
