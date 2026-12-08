const { Penulis, Komik } = require("../models");
module.exports = require("./crud")(Penulis, ["nama"], [{ model: Komik, as: "komik" }]);
