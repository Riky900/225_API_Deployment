module.exports = {
  async up(q, S) {
    const base = () => ({
      id: { type: S.INTEGER, autoIncrement: true, primaryKey: true },
      createdAt: { type: S.DATE, allowNull: false },
      updatedAt: { type: S.DATE, allowNull: false }
    });
    const text = { type: S.STRING, allowNull: false };
    const fk = (table) => ({
      type: S.INTEGER, allowNull: false,
      references: { model: table, key: "id" }, onDelete: "CASCADE"
    });
    await q.createTable("penulis", { ...base(), nama: text });
    await q.createTable("genre", { ...base(), nama: text });
    await q.createTable("komik", { ...base(), judul: text, penulisId: fk("penulis"), genreId: fk("genre") });
  },
  async down(q) {
    await q.dropTable("komik");
    await q.dropTable("genre");
    await q.dropTable("penulis");
  }
};
