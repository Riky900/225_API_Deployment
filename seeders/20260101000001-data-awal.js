const stamp = () => ({ createdAt: new Date(), updatedAt: new Date() });
module.exports = {
  async up(q) {
    // id tidak diisi manual agar sequence PostgreSQL tetap benar
    await q.bulkInsert("penulis", [{ nama: "Penulis Contoh", ...stamp() }]);
    await q.bulkInsert("genre", [{ nama: "Petualangan", ...stamp() }]);
    await q.bulkInsert("komik", [{ judul: "Komik Contoh", penulisId: 1, genreId: 1, ...stamp() }]);
  },
  async down(q) {
    for (const t of ["komik", "genre", "penulis"]) await q.bulkDelete(t, null, {});
  }
};
