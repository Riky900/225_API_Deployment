const { Genre, Komik } = require("../models");
module.exports = require("./crud")(Genre, ["nama"], [{ model: Komik, as: "komik" }]);
