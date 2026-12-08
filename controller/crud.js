module.exports = (Model, fields, include = []) => {
  const pick = (body = {}) =>
    Object.fromEntries(fields.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));
  const handle = (fn) => async (req, res) => {
    try {
      await fn(req, res);
    } catch (error) {
      console.error(error);
      const invalid = /Validation|ForeignKey/.test(error.name);
      res.status(invalid ? 400 : 500).json({ message: invalid ? error.message : "Terjadi kesalahan server" });
    }
  };
  const find = async (req, res) => {
    const id = Number(req.params.id);
    const data = Number.isInteger(id) ? await Model.findByPk(id, { include }) : null;
    if (!data) res.status(404).json({ message: "Data tidak ditemukan" });
    return data;
  };
  return {
    getAll: handle(async (req, res) => res.json(await Model.findAll({ include, order: [["id", "ASC"]] }))),
    getById: handle(async (req, res) => {
      const data = await find(req, res);
      if (data) res.json(data);
    }),
    create: handle(async (req, res) => res.status(201).json(await Model.create(pick(req.body)))),
    update: handle(async (req, res) => {
      const data = await find(req, res);
      if (data) res.json(await data.update(pick(req.body)));
    }),
    remove: handle(async (req, res) => {
      const data = await find(req, res);
      if (!data) return;
      await data.destroy();
      res.json({ message: "Data dihapus" });
    })
  };
};
