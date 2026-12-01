const db = require('../models');
const komik = db.Komik;
const penulis = db.Penulis;
const genre = db.Genre;

async function getAllKomik(req, res) {
    try {
        const komiks = await komik.findAll({
            include: [
                {
                    model: penulis,
                    as: 'penulis',
                    attributes: ['id', 'nama', 'email']
                },
                {
                    model: genre,
                    as: 'genres',
                    through: { attributes: [] },
                }
            ]
        });
        return res.status(200).json(komiks);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function create(req, res) {
    try {
        const { judul, sinopsis, tahun_terbit, penulis_id, genre_ids } = req.body;
        const penulis = await db.Penulis.findByPk(penulis_id);
        if (!penulis) {
            return res.status(404).json({ message: 'Penulis tidak ditemukan.' });
        }

        const gambar = req.file ? req.file.filename : null;
        const komik = await db.Komik.create({
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id,
            gambar
        });

        if (genre_ids) {
            const parsedGenres = Array.isArray(genre_ids) ? genre_ids : JSON.parse(genre_ids);
            const genres = await db.Genre.findAll({
                where: {
                    id: parsedGenres
                }
            });
            await komik.setGenres(genres);
        }

        const result = await db.Komik.findByPk(komik.id, {
            include: [
                {   
                    model: penulis,
                    as: 'penulis',
                    attributes: ['id', 'nama', 'email']
                },
                {
                    model: genre,
                    as: 'genres',
                    through: { attributes: [] },
                }
            ]
        });
        return res.status(201).json({
            message: 'Komik berhasil ditambahkan.',
            data: result
        });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function update(req, res) {
    try {
        const { id } = req.params;
        const { judul, sinopsis, tahun_terbit, penulis_id, genre_ids } = req.body;

        const komik = await db.Komik.findByPk(id);
        if (!komik) {
            return res.status(404).json({ message: 'Komik tidak ditemukan.' });
        }

        await komik.update({
            judul,
            sinopsis,
            tahun_terbit,
            penulis_id
        });

        if (genre_ids) {
            const parsedGenres = Array.isArray(genre_ids) ? genre_ids : JSON.parse(genre_ids);
            const genres = await db.Genre.findAll({
                where: {
                    id: parsedGenres
                }
            });
            await komik.setGenres(genres);
        }

        const result = await db.Komik.findByPk(komik.id, {
            include: [
                {   
                    model: penulis,
                    as: 'penulis',
                    attributes: ['id', 'nama', 'email']
                },
                {
                    model: genre,
                    as: 'genres',
                    through: { attributes: [] },
                }
            ]
        });
        return res.status(200).json({
            message: 'Komik berhasil diperbarui.',
            data: result
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

async function remove(req, res) {
    try {
        const { id } = req.params;
        const komik = await db.Komik.findByPk(id);
        if (!komik) {
            return res.status(404).json({ message: 'Komik tidak ditemukan.' });
        }
        await komik.destroy();
        return res.status(200).json({ message: 'Komik berhasil dihapus.' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getAllKomik,
    create,
    update,
    remove
};