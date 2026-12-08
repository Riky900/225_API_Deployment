const router = require("express").Router();
const jwt = require("jsonwebtoken");
const auth = require("../middleware/authMiddleware");

router.post("/login", (req, res) => {
  const { username, password } = req.body || {};
  const { ADMIN_USER, ADMIN_PASS, JWT_SECRET, JWT_EXPIRES } = process.env;
  if (!ADMIN_USER || !ADMIN_PASS || username !== ADMIN_USER || password !== ADMIN_PASS) {
    return res.status(401).json({ message: "Login gagal" });
  }
  res.json({ token: jwt.sign({ username }, JWT_SECRET, { expiresIn: JWT_EXPIRES || "1d" }) });
});

for (const name of ["komik", "penulis", "genre"]) {
  const c = require(`../controller/${name}Controller`);
  router.get(`/${name}`, c.getAll);
  router.get(`/${name}/:id`, c.getById);
  router.post(`/${name}`, auth, c.create);
  router.put(`/${name}/:id`, auth, c.update);
  router.delete(`/${name}/:id`, auth, c.remove);
}

module.exports = router;
